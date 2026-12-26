'use server'

import { headers } from 'next/headers'

import { draftLeadReply, textToHtml } from '@/lib/assistant'
import { getPayloadClient } from '@/lib/data'
import { isLocale } from '@/lib/i18n'

export type FormState = { ok: boolean; error?: string; download?: { url: string; name: string } } | null

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const hits = new Map<string, number[]>()

/** Max `limit` submissions per IP per 10 minutes for each form. */
async function rateLimited(key: string, limit = 5): Promise<boolean> {
  const h = await headers()
  const ip = h.get('x-real-ip') || h.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  const id = `${key}:${ip}`
  const now = Date.now()
  const recent = (hits.get(id) ?? []).filter((t) => now - t < 10 * 60 * 1000)
  recent.push(now)
  hits.set(id, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > limit
}

async function turnstileOk(form: FormData): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) return true // Turnstile not configured yet: honeypot + rate limit only
  const token = String(form.get('cf-turnstile-response') ?? '')
  if (!token) return false
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: new URLSearchParams({ secret, response: token }),
  })
  const data = (await res.json().catch(() => ({}))) as { success?: boolean }
  return Boolean(data.success)
}

const str = (form: FormData, key: string, max = 500) => String(form.get(key) ?? '').trim().slice(0, max)
const localeOf = (form: FormData) => {
  const l = str(form, 'locale', 5)
  return isLocale(l) ? l : 'es'
}

async function upsertSubscriber(email: string, locale: string, source: string) {
  const payload = await getPayloadClient()
  const existing = await payload.find({ collection: 'subscribers', where: { email: { equals: email } }, limit: 1 })
  if (existing.docs[0]) {
    if (existing.docs[0].status !== 'subscribed') {
      await payload.update({ collection: 'subscribers', id: existing.docs[0].id, data: { status: 'subscribed', consentAt: new Date().toISOString() } })
    }
    return
  }
  await payload.create({ collection: 'subscribers', data: { email, locale, source, status: 'subscribed', consentAt: new Date().toISOString() } })
}

export async function subscribeAction(_prev: FormState, form: FormData): Promise<FormState> {
  if (str(form, 'website')) return { ok: true } // honeypot: pretend success
  if (await rateLimited('subscribe')) return { ok: false, error: 'rate' }
  const email = str(form, 'email', 200).toLowerCase()
  if (!EMAIL_RE.test(email)) return { ok: false, error: 'email' }
  try {
    await upsertSubscriber(email, localeOf(form), str(form, 'source', 80) || 'newsletter')
    return { ok: true }
  } catch {
    return { ok: false, error: 'server' }
  }
}

export async function leadMagnetAction(_prev: FormState, form: FormData): Promise<FormState> {
  if (str(form, 'website')) return { ok: true }
  if (await rateLimited('magnet', 10)) return { ok: false, error: 'rate' }
  const email = str(form, 'email', 200).toLowerCase()
  if (!EMAIL_RE.test(email)) return { ok: false, error: 'email' }
  const slug = str(form, 'magnet', 120)
  try {
    const payload = await getPayloadClient()
    const res = await payload.find({ collection: 'lead-magnets', where: { and: [{ slug: { equals: slug } }, { active: { equals: true } }] }, limit: 1, depth: 1 })
    const magnet = res.docs[0]
    const file = magnet && typeof magnet.file === 'object' ? magnet.file : null
    if (!magnet || !file?.url) return { ok: false, error: 'server' }
    await upsertSubscriber(email, localeOf(form), `magnet:${slug}`)
    return { ok: true, download: { url: file.url, name: magnet.title } }
  } catch {
    return { ok: false, error: 'server' }
  }
}

const REASONS = ['consulting', 'support', 'partnership', 'press', 'other'] as const

export async function contactAction(_prev: FormState, form: FormData): Promise<FormState> {
  if (str(form, 'website')) return { ok: true }
  if (await rateLimited('contact', 3)) return { ok: false, error: 'rate' }
  if (!(await turnstileOk(form))) return { ok: false, error: 'captcha' }

  const name = str(form, 'name', 120)
  const email = str(form, 'email', 200).toLowerCase()
  const company = str(form, 'company', 120)
  const message = str(form, 'message', 5000)
  const reasonRaw = str(form, 'reason', 20)
  const reason = (REASONS as readonly string[]).includes(reasonRaw) ? (reasonRaw as (typeof REASONS)[number]) : 'other'
  const locale = localeOf(form)
  if (!name || !EMAIL_RE.test(email) || message.length < 10) return { ok: false, error: 'fields' }

  try {
    const payload = await getPayloadClient()
    const lead = await payload.create({
      collection: 'leads',
      data: { name, email, company, reason, message, locale, sourcePage: str(form, 'sourcePage', 300), source: 'contact-form' },
    })

    const settings = await payload.findGlobal({ slug: 'site-settings' })
    const aiReply = await draftLeadReply({ name, company, reason, message, locale }, settings.bookingUrl)
    const ownerEmail = process.env.OWNER_EMAIL || settings.contactEmail
    const send = async (args: Parameters<typeof payload.sendEmail>[0]) => {
      try {
        await payload.sendEmail(args)
      } catch (err) {
        payload.logger.error({ err }, 'Email failed')
      }
    }
    if (ownerEmail) {
      await send({
        to: ownerEmail,
        replyTo: email,
        subject: `Nuevo contacto (${reason}): ${name}`,
        text: `${name} <${email}>${company ? ` — ${company}` : ''}\nMotivo: ${reason}\nIdioma: ${locale}\nCRM: ${process.env.NEXT_PUBLIC_SERVER_URL || ''}/admin/collections/leads/${lead.id}\n\n${message}${aiReply ? `\n\n— Respuesta automática ya enviada —\n\n${aiReply}` : ''}`,
      })
    }
    if (aiReply) {
      await send({
        to: email,
        replyTo: ownerEmail || undefined,
        subject: { es: 'Re: tu mensaje — Youssef El Karmi', en: 'Re: your message — Youssef El Karmi', fr: 'Re : votre message — Youssef El Karmi' }[locale],
        text: aiReply,
        html: textToHtml(aiReply),
      })
      await payload
        .update({ collection: 'leads', id: lead.id, data: { aiReply, aiRepliedAt: new Date().toISOString() } })
        .catch((err) => payload.logger.error({ err }, 'Saving AI reply failed'))
      return { ok: true }
    }
    await send({
      to: email,
      subject: { es: 'Recibí tu mensaje — Youssef El Karmi', en: 'I got your message — Youssef El Karmi', fr: 'J’ai bien reçu votre message — Youssef El Karmi' }[locale],
      text: {
        es: `Hola ${name},\n\nGracias por escribir. Recibí tu mensaje y te responderé en 1–2 días hábiles.\n\nYoussef El Karmi`,
        en: `Hi ${name},\n\nThanks for reaching out. I got your message and will reply within 1–2 business days.\n\nYoussef El Karmi`,
        fr: `Bonjour ${name},\n\nMerci pour votre message. Je l’ai bien reçu et je vous répondrai sous 1 à 2 jours ouvrés.\n\nYoussef El Karmi`,
      }[locale],
    })
    return { ok: true }
  } catch {
    return { ok: false, error: 'server' }
  }
}
