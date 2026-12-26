import crypto from 'crypto'
import nodemailer from 'nodemailer'
import type { EmailAdapter, Payload, SendEmailOptions } from 'payload'

import { href, type Locale } from './i18n'

/**
 * All mail the site sends. The SMTP account is set in the dashboard (Settings → Email & notifications);
 * SMTP_* variables on the server work as a fallback, so nothing has to live in the repository.
 */
export const MAIL_DEFAULTS = { host: 'smtp.zoho.com', port: 465, user: 'contact@youssefelkarmi.tech', fromName: 'Youssef El Karmi' }

export type NotifyKind = 'notifyContact' | 'notifyChat' | 'notifySubscriber' | 'notifyDownload'

export async function mailSettings(payload: Payload) {
  const s = await payload.findGlobal({ slug: 'email-settings', depth: 0, overrideAccess: true, showHiddenFields: true })
  let pass = ''
  if (s.passwordEnc) {
    try {
      pass = payload.decrypt(s.passwordEnc)
    } catch {
      payload.logger.error('Email: the saved SMTP password cannot be read (PAYLOAD_SECRET changed?). Save it again.')
    }
  }
  const smtp = pass
    ? { host: s.host || MAIL_DEFAULTS.host, port: s.port || MAIL_DEFAULTS.port, user: s.user || MAIL_DEFAULTS.user, pass }
    : process.env.SMTP_PASS
      ? {
          host: process.env.SMTP_HOST || MAIL_DEFAULTS.host,
          port: Number(process.env.SMTP_PORT) || MAIL_DEFAULTS.port,
          user: process.env.SMTP_USER || MAIL_DEFAULTS.user,
          pass: process.env.SMTP_PASS,
        }
      : null
  return { ...s, smtp, fromName: s.fromName || MAIL_DEFAULTS.fromName }
}

export async function sendSmtp(payload: Payload, message: SendEmailOptions) {
  const { smtp, fromName } = await mailSettings(payload)
  if (!smtp) return null
  const transport = nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.port === 465,
    requireTLS: smtp.port !== 465,
    auth: { user: smtp.user, pass: smtp.pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  })
  // Zoho only accepts mail sent from the address that signs in.
  return transport.sendMail({ ...message, from: { name: fromName, address: smtp.user } })
}

/** Uses SMTP when it is set up, otherwise the given adapter (Resend), otherwise fails so the caller can log it. */
export const siteEmailAdapter =
  (fallback?: EmailAdapter): EmailAdapter =>
  ({ payload }) => {
    const other = fallback?.({ payload })
    return {
      name: 'site-smtp',
      defaultFromAddress: other?.defaultFromAddress ?? MAIL_DEFAULTS.user,
      defaultFromName: MAIL_DEFAULTS.fromName,
      sendEmail: async (message) => {
        const sent = await sendSmtp(payload, message)
        if (sent) return sent
        if (other) return other.sendEmail(message)
        throw new Error('Email is not set up: add the SMTP password in the dashboard, Settings → Email & notifications.')
      },
    }
  }

const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const base = () => process.env.NEXT_PUBLIC_SERVER_URL || 'https://youssefelkarmi.tech'

export type Mail = {
  title: string
  lang?: Locale
  /** Hidden line that inboxes show next to the subject. */
  preview?: string
  rows?: [string, string | null | undefined][]
  text?: string
  button?: { label: string; url: string }
  links?: { heading: string; items: { label: string; text: string; url: string }[] }
  /** Closes with the name, role and city. For mail to visitors. */
  signature?: boolean
  footer?: { text: string; label?: string; url?: string }
}

const ROLE = { es: 'Product Owner · SEO/GEO, e-commerce y CRM', en: 'Product Owner · SEO/GEO, e-commerce and CRM', fr: 'Product Owner · SEO/GEO, e-commerce et CRM' }
const PLACE = { es: 'Ciudad de México', en: 'Mexico City', fr: 'Mexico' }

// The site's three colours: cream, black and taupe (styles.css). Mail readers need them written inline.
const CREAM = '#f5f0e8'
const PANEL = '#fdfbf7'
const BLACK = '#000000'
const TAUPE = '#524d44'
const LINE = '#dfd9cf'
const FONT = "Manrope,'Segoe UI',-apple-system,BlinkMacSystemFont,Helvetica,Arial,sans-serif"

const linkify = (text: string) =>
  esc(text)
    .replace(/https?:\/\/[^\s<)]+[^\s<).,;:!?]/g, (u) => `<a href="${u}" style="color:${BLACK};text-decoration:underline">${u}</a>`)
    .replace(/\n/g, '<br>')
const row = (inner: string, pad: string) => `<tr><td class="px" style="padding:${pad}">${inner}</td></tr>`

/** The layout shared by every message, in the site's own style, plus a text version for readers that do not show HTML. */
export function renderMail(m: Mail): { html: string; text: string } {
  const lang = m.lang ?? 'es'
  const rows = (m.rows ?? []).filter((r): r is [string, string] => Boolean(r[1]))
  const text = [
    m.title,
    rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
    m.text,
    m.button ? `${m.button.label}: ${m.button.url}` : '',
    m.links ? `${m.links.heading}\n${m.links.items.map((l) => `- ${l.label}: ${l.url}`).join('\n')}` : '',
    m.signature ? `Youssef El Karmi\n${ROLE[lang]}\n${base()}` : '',
    m.footer ? `${m.footer.text}${m.footer.url ? ` ${m.footer.label}: ${m.footer.url}` : ''}` : '',
  ]
    .filter(Boolean)
    .join('\n\n')

  const body = [
    rows.length
      ? row(
          `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows
            .map(
              ([k, v]) =>
                `<tr><td width="120" style="padding:11px 16px 11px 0;border-bottom:1px solid ${LINE};color:${TAUPE};font:500 14px/1.5 ${FONT};vertical-align:top">${esc(k)}</td><td style="padding:11px 0;border-bottom:1px solid ${LINE};color:${BLACK};font:600 15px/1.5 ${FONT};word-break:break-word">${esc(v)}</td></tr>`,
            )
            .join('')}</table>`,
          '26px 40px 0',
        )
      : '',
    m.text
      ? row(
          m.text
            .split(/\n{2,}/)
            .map((p) => `<p style="margin:0 0 16px;color:${BLACK};font:400 16px/1.65 ${FONT};word-break:break-word">${linkify(p)}</p>`)
            .join(''),
          '28px 40px 0',
        )
      : '',
    m.button
      ? row(
          `<table role="presentation" cellpadding="0" cellspacing="0"><tr><td bgcolor="${BLACK}" style="border-radius:999px"><a href="${esc(m.button.url)}" style="display:inline-block;padding:15px 30px;color:${CREAM};font:700 15px/1 ${FONT};text-decoration:none">${esc(m.button.label)}</a></td></tr></table>`,
          '12px 40px 0',
        )
      : '',
    m.links
      ? row(
          `<p style="margin:0 0 4px;color:${BLACK};font:700 17px/1.4 ${FONT}">${esc(m.links.heading)}</p><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${m.links.items
            .map(
              (l) =>
                `<tr><td style="padding:14px 0;border-bottom:1px solid ${LINE}"><a href="${esc(l.url)}" style="color:${BLACK};font:700 15px/1.45 ${FONT};text-decoration:underline">${esc(l.label)}</a><br><span style="color:${TAUPE};font:400 14px/1.5 ${FONT}">${esc(l.text)}</span></td></tr>`,
            )
            .join('')}</table>`,
          '34px 40px 0',
        )
      : '',
    m.signature
      ? row(
          `<table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="vertical-align:middle"><span style="color:${BLACK};font:700 16px/1.4 ${FONT}">Youssef El Karmi</span><br><span style="color:${TAUPE};font:400 14px/1.5 ${FONT}">${ROLE[lang]}<br>${PLACE[lang]}</span></td></tr></table>`,
          '34px 40px 0',
        )
      : '',
  ].join('')

  const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>${esc(m.title)}</title><style>:root{color-scheme:light}@media(max-width:600px){.px{padding-left:24px!important;padding-right:24px!important}.h1{font-size:27px!important}}</style></head>
<body style="margin:0;padding:0;background:${CREAM}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(m.preview ?? '')}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${CREAM}"><tr><td align="center" style="padding:32px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" bgcolor="${PANEL}" style="width:100%;max-width:600px;border-radius:22px;overflow:hidden;text-align:left">
<tr><td class="px" bgcolor="${BLACK}" style="padding:30px 40px 38px;border-radius:22px 22px 0 0">
<table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="padding-right:12px;vertical-align:middle"><a href="${base()}/${lang}"><img src="${base()}/youssef-email.png" width="48" height="48" alt="" style="display:block;border-radius:50%;border:0"></a></td><td style="vertical-align:middle"><a href="${base()}/${lang}" style="color:${CREAM};font:800 19px/1.2 ${FONT};letter-spacing:-0.02em;text-decoration:none">Youssef El Karmi</a></td></tr></table>
<h1 class="h1" style="margin:36px 0 0;color:${CREAM};font:700 33px/1.15 ${FONT};letter-spacing:-0.02em">${esc(m.title)}</h1>
</td></tr>
${body}
<tr><td style="padding:0 0 40px;font-size:0;line-height:0">&nbsp;</td></tr>
</table>
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px"><tr><td align="center" style="padding:22px 24px 0;color:${TAUPE};font:400 13px/1.6 ${FONT}">
${m.footer ? `${esc(m.footer.text)}${m.footer.url ? ` <a href="${esc(m.footer.url)}" style="color:${TAUPE}">${esc(m.footer.label ?? m.footer.url)}</a>` : ''}<br>` : ''}<a href="${base()}/${lang}" style="color:${TAUPE}">youssefelkarmi.tech</a>
</td></tr></table>
</td></tr></table></body></html>`
  return { html, text }
}

/** Address that receives the site's notices. */
export async function ownerAddress(payload: Payload) {
  const s = await payload.findGlobal({ slug: 'email-settings', depth: 0, overrideAccess: true })
  if (s.notifyTo) return s.notifyTo
  if (process.env.OWNER_EMAIL) return process.env.OWNER_EMAIL
  return (await payload.findGlobal({ slug: 'site-settings', depth: 0 })).contactEmail || MAIL_DEFAULTS.user
}

/** Tells the owner that something happened. Never throws: a mail problem must not break a form. */
export async function notifyOwner(payload: Payload, kind: NotifyKind, subject: string, mail: Mail, replyTo?: string) {
  try {
    const s = await payload.findGlobal({ slug: 'email-settings', depth: 0, overrideAccess: true })
    if (s[kind] === false) return
    await payload.sendEmail({ to: await ownerAddress(payload), replyTo, subject, ...renderMail(mail) })
  } catch (err) {
    payload.logger.error({ err }, `Email: ${kind} failed`)
  }
}

export const adminUrl = (path: string) => `${base()}/admin${path}`

const sign = (email: string) => crypto.createHmac('sha256', process.env.PAYLOAD_SECRET || '').update(`unsubscribe:${email}`).digest('hex').slice(0, 32)
export const unsubscribeUrl = (email: string, locale: string) => `${base()}/api/unsubscribe?e=${encodeURIComponent(email)}&l=${locale}&t=${sign(email)}`
export function validUnsubscribe(email: string, token: string) {
  const good = Buffer.from(sign(email))
  const got = Buffer.from(token)
  return good.length === got.length && crypto.timingSafeEqual(good, got)
}

/** First name for a greeting. Anything that is not a plain name is dropped, so the form cannot be used to send someone a link or an ad. */
const greetName = (name: string) => {
  const first = name.trim().split(/\s+/)[0] ?? ''
  return /^[\p{L}'’-]{2,24}$/u.test(first) ? ` ${first}` : ''
}

const COPY = {
  es: {
    reply: {
      subject: 'Recibí tu mensaje — Youssef El Karmi',
      aiSubject: 'Re: tu mensaje — Youssef El Karmi',
      title: 'Recibí tu mensaje',
      preview: 'Te respondo personalmente en 1 o 2 días hábiles.',
      text: (n: string) => `Hola${n}:\n\nGracias por escribirme. Tu mensaje ya está conmigo y te responderé personalmente en 1 o 2 días hábiles.\n\nSi quieres agregar algo, responde a este correo y lo leo junto con lo demás.`,
      book: 'Elegir un horario',
      auto: 'Esta es una respuesta automática porque alguien escribió con este correo en mi sitio. Si no fuiste tú, puedes ignorarla.',
      heading: 'Mientras tanto',
      links: { services: ['Servicios', 'Qué hago y cómo trabajo'], experience: ['Experiencia', 'Proyectos y empresas donde he trabajado'], blog: ['Blog', 'Guías de e-commerce, SEO, CRM e IA'] },
    },
    welcome: { subject: 'Suscripción confirmada — Youssef El Karmi', title: 'Gracias por suscribirte', preview: 'Tu correo quedó en la lista.', text: 'Tu correo quedó en la lista. Recibirás los artículos y recursos más útiles sobre e-commerce, SEO, CRM e IA.', button: 'Leer el blog' },
    download: { subject: 'Tu descarga', title: 'Tu recurso está listo', preview: 'Aquí tienes el enlace para descargarlo cuando quieras.', text: (r: string) => `Gracias por tu interés. Aquí tienes «${r}». Guarda este correo para descargarlo de nuevo cuando quieras.`, button: 'Descargar' },
    bye: { text: 'Recibes este correo porque te suscribiste en mi sitio.', label: 'Darme de baja' },
  },
  en: {
    reply: {
      subject: 'I got your message — Youssef El Karmi',
      aiSubject: 'Re: your message — Youssef El Karmi',
      title: 'I got your message',
      preview: 'I will answer you personally within 1 to 2 business days.',
      text: (n: string) => `Hi${n},\n\nThanks for writing. Your message has reached me and I will answer you personally within 1 to 2 business days.\n\nIf you want to add something, reply to this email and I will read it with the rest.`,
      book: 'Pick a time',
      auto: 'This is an automatic reply because someone used this address on my site. If it was not you, you can ignore it.',
      heading: 'In the meantime',
      links: { services: ['Services', 'What I do and how I work'], experience: ['Experience', 'Projects and companies I have worked with'], blog: ['Blog', 'Guides on e-commerce, SEO, CRM and AI'] },
    },
    welcome: { subject: 'Subscription confirmed — Youssef El Karmi', title: 'Thanks for subscribing', preview: 'Your email is on the list.', text: 'Your email is on the list. You will get the most useful articles and resources on e-commerce, SEO, CRM and AI.', button: 'Read the blog' },
    download: { subject: 'Your download', title: 'Your resource is ready', preview: 'Here is the link, to use whenever you need it.', text: (r: string) => `Thanks for your interest. Here is “${r}”. Keep this email to download it again whenever you like.`, button: 'Download' },
    bye: { text: 'You get this email because you subscribed on my site.', label: 'Unsubscribe' },
  },
  fr: {
    reply: {
      subject: 'J’ai bien reçu votre message — Youssef El Karmi',
      aiSubject: 'Re : votre message — Youssef El Karmi',
      title: 'J’ai bien reçu votre message',
      preview: 'Je vous réponds personnellement sous 1 à 2 jours ouvrés.',
      text: (n: string) => `Bonjour${n},\n\nMerci de m’avoir écrit. Votre message m’est bien parvenu et je vous répondrai personnellement sous 1 à 2 jours ouvrés.\n\nPour ajouter quelque chose, répondez à cet e-mail : je le lirai avec le reste.`,
      book: 'Choisir un horaire',
      auto: 'Ceci est une réponse automatique, car quelqu’un a utilisé cette adresse sur mon site. Si ce n’était pas vous, vous pouvez l’ignorer.',
      heading: 'En attendant',
      links: { services: ['Services', 'Ce que je fais et comment je travaille'], experience: ['Parcours', 'Projets et entreprises où j’ai travaillé'], blog: ['Blog', 'Guides sur l’e-commerce, le SEO, le CRM et l’IA'] },
    },
    welcome: { subject: 'Inscription confirmée — Youssef El Karmi', title: 'Merci pour votre inscription', preview: 'Votre adresse est bien sur la liste.', text: 'Votre adresse est bien sur la liste. Vous recevrez les articles et ressources les plus utiles sur l’e-commerce, le SEO, le CRM et l’IA.', button: 'Lire le blog' },
    download: { subject: 'Votre téléchargement', title: 'Votre ressource est prête', preview: 'Voici le lien, à utiliser quand vous voulez.', text: (r: string) => `Merci pour votre intérêt. Voici « ${r} ». Gardez cet e-mail pour la télécharger à nouveau quand vous voulez.`, button: 'Télécharger' },
    bye: { text: 'Vous recevez cet e-mail parce que vous vous êtes inscrit sur mon site.', label: 'Me désinscrire' },
  },
}

/** The automatic answer to anyone who writes, from the contact form or the chat. `body` replaces the standard text when the assistant drafted one. */
export async function autoReply(payload: Payload, to: { name: string; email: string; locale: Locale; body?: string | null; bookingUrl?: string | null }): Promise<boolean> {
  try {
    const s = await payload.findGlobal({ slug: 'email-settings', depth: 0, overrideAccess: true })
    if (s.autoReply === false) return false
    const c = COPY[to.locale].reply
    const page = (k: 'services' | 'experience' | 'blog') => ({ label: c.links[k][0], text: c.links[k][1], url: `${base()}${href(to.locale, `/${k}`)}` })
    await payload.sendEmail({
      to: to.email,
      replyTo: await ownerAddress(payload),
      subject: to.body ? c.aiSubject : c.subject,
      ...renderMail({
        lang: to.locale,
        title: c.title,
        preview: c.preview,
        text: to.body || c.text(greetName(to.name)),
        button: to.bookingUrl ? { label: c.book, url: to.bookingUrl } : undefined,
        links: { heading: c.heading, items: [page('services'), page('experience'), page('blog')] },
        signature: true,
        footer: { text: c.auto },
      }),
      headers: { 'Auto-Submitted': 'auto-replied', 'X-Auto-Response-Suppress': 'All' },
    })
    return true
  } catch (err) {
    payload.logger.error({ err }, 'Email: automatic reply failed')
    return false
  }
}

const unsubscribeParts = (email: string, locale: Locale) => {
  const url = unsubscribeUrl(email, locale)
  return {
    footer: { ...COPY[locale].bye, url },
    headers: { 'List-Unsubscribe': `<${url}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
  }
}

export async function welcomeSubscriber(payload: Payload, email: string, locale: Locale) {
  try {
    const s = await payload.findGlobal({ slug: 'email-settings', depth: 0, overrideAccess: true })
    if (s.welcomeSubscriber === false) return
    const c = COPY[locale].welcome
    const { footer, headers } = unsubscribeParts(email, locale)
    await payload.sendEmail({
      to: email,
      subject: c.subject,
      ...renderMail({ lang: locale, title: c.title, preview: c.preview, text: c.text, button: { label: c.button, url: `${base()}${href(locale, '/blog')}` }, signature: true, footer }),
      headers,
    })
  } catch (err) {
    payload.logger.error({ err }, 'Email: welcome failed')
  }
}

export async function sendDownload(payload: Payload, email: string, locale: Locale, file: { title: string; url: string }) {
  try {
    const c = COPY[locale].download
    const { footer, headers } = unsubscribeParts(email, locale)
    await payload.sendEmail({
      to: email,
      subject: `${c.subject}: ${file.title}`,
      ...renderMail({ lang: locale, title: c.title, preview: c.preview, text: c.text(file.title), button: { label: c.button, url: new URL(file.url, base()).href }, signature: true, footer }),
      headers,
    })
  } catch (err) {
    payload.logger.error({ err }, 'Email: download failed')
  }
}
