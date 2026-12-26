'use server'

import { headers } from 'next/headers'
import { after } from 'next/server'

import { draftLeadReply } from '@/lib/assistant'
import { getPayloadClient } from '@/lib/data'
import { isLocale } from '@/lib/i18n'
import { adminUrl, autoReply, notifyOwner, sendDownload, welcomeSubscriber } from '@/lib/mail'

export type FormState = { ok: boolean; error?: string; reason?: string; download?: { url: string; name: string } } | null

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

/** Returns true when the person was not already on the list. */
async function upsertSubscriber(email: string, locale: string, source: string): Promise<boolean> {
  const payload = await getPayloadClient()
  const existing = await payload.find({ collection: 'subscribers', where: { email: { equals: email } }, limit: 1 })
  if (existing.docs[0]) {
    if (existing.docs[0].status !== 'subscribed') {
      await payload.update({ collection: 'subscribers', id: existing.docs[0].id, data: { status: 'subscribed', consentAt: new Date().toISOString() } })
      return true
    }
    return false
  }
  await payload.create({ collection: 'subscribers', data: { email, locale, source, status: 'subscribed', consentAt: new Date().toISOString() } })
  return true
}

export async function subscribeAction(_prev: FormState, form: FormData): Promise<FormState> {
  if (str(form, 'website')) return { ok: true } // honeypot: pretend success
  if (await rateLimited('subscribe')) return { ok: false, error: 'rate' }
  const email = str(form, 'email', 200).toLowerCase()
  if (!EMAIL_RE.test(email)) return { ok: false, error: 'email' }
  try {
    const locale = localeOf(form)
    const source = str(form, 'source', 80) || 'newsletter'
    if (await upsertSubscriber(email, locale, source)) {
      const payload = await getPayloadClient()
      after(async () => {
        await notifyOwner(payload, 'notifySubscriber', `Nuevo suscriptor: ${email}`, {
          title: 'Nuevo suscriptor del boletín',
          rows: [['Correo', email], ['Idioma', locale], ['Origen', source]],
          button: { label: 'Ver suscriptores', url: adminUrl('/collections/subscribers') },
        })
        await welcomeSubscriber(payload, email, locale)
      })
    }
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
    const locale = localeOf(form)
    await upsertSubscriber(email, locale, `magnet:${slug}`)
    after(async () => {
      await notifyOwner(payload, 'notifyDownload', `Descarga: ${magnet.title}`, {
        title: 'Alguien descargó un recurso',
        rows: [['Recurso', magnet.title], ['Correo', email], ['Idioma', locale]],
        button: { label: 'Ver suscriptores', url: adminUrl('/collections/subscribers') },
      })
      await sendDownload(payload, email, locale, { title: magnet.title, url: file.url as string })
    })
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

    // The visitor sees the confirmation at once; the mail goes out right after.
    const sourcePage = str(form, 'sourcePage', 300)
    after(async () => {
      const settings = await payload.findGlobal({ slug: 'site-settings' })
      const aiReply = await draftLeadReply({ name, company, reason, message, locale }, settings.bookingUrl)
      await notifyOwner(
        payload,
        'notifyContact',
        `Nuevo contacto (${reason}): ${name}`,
        {
          title: `Nuevo mensaje de ${name}`,
          rows: [['Correo', email], ['Empresa', company], ['Motivo', reason], ['Idioma', locale], ['Página', sourcePage]],
          text: `${message}${aiReply ? `\n\nRespuesta automática preparada para esta persona:\n\n${aiReply}` : ''}`,
          button: { label: 'Abrir en el CRM', url: adminUrl(`/collections/leads/${lead.id}`) },
        },
        email,
      )
      if ((await autoReply(payload, { name, email, locale, body: aiReply, bookingUrl: settings.bookingUrl })) && aiReply) {
        await payload
          .update({ collection: 'leads', id: lead.id, data: { aiReply, aiRepliedAt: new Date().toISOString() } })
          .catch((err) => payload.logger.error({ err }, 'Saving AI reply failed'))
      }
    })
    return { ok: true, reason }
  } catch {
    return { ok: false, error: 'server' }
  }
}
