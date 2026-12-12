import type { Payload } from 'payload'

import { richText } from './richtext'

/* eslint-disable @typescript-eslint/no-explicit-any */

export type LegalPage = { slug: string; es: [string, string[]]; en: [string, string[]] }

/**
 * Legal texts that describe what the site really does: contact and newsletter forms stored in
 * the site's own database, email sent through Resend, spam protection with Cloudflare Turnstile,
 * Google Analytics only after consent, and the optional AI chat (Anthropic).
 */
export const LEGAL: LegalPage[] = [
  {
    slug: 'aviso-de-privacidad',
    es: ['Aviso de privacidad', [
      'Youssef El Karmi, con domicilio en Ciudad de México, es el responsable del tratamiento de los datos personales que se recaban en youssefelkarmi.tech, conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP) y, cuando aplica, el Reglamento General de Protección de Datos de la Unión Europea (RGPD).',
      '## Qué datos recabo',
      'Formulario de contacto: nombre, correo electrónico, empresa (opcional), motivo y mensaje. Boletín y recursos descargables: correo electrónico e idioma. Cuenta y compras, si te registras o compras en la tienda: nombre, correo y datos del pedido. Datos técnicos: dirección IP (para evitar spam y abusos) y, solo si aceptas las cookies de analítica, datos de navegación agregados de Google Analytics. No recabo datos personales sensibles.',
      '## Para qué los uso',
      'Finalidades necesarias: responder tus mensajes, entregar lo que compras o descargas, gestionar tu cuenta y proteger el sitio contra spam. Finalidades que dependen de tu consentimiento: enviarte el boletín y medir el uso del sitio con Google Analytics. Puedes darte de baja del boletín en cualquier momento con el enlace de cada correo o escribiéndome.',
      '## Con quién se comparten',
      'Solo con proveedores que prestan el servicio por mi cuenta: Hostinger (alojamiento del sitio y la base de datos), Resend (envío de correos), Cloudflare Turnstile (verificación anti-spam del formulario), Google Analytics (medición, solo con tu consentimiento) y Anthropic (si usas el asistente de chat, tu pregunta se envía para generar la respuesta y no se guarda en este sitio). Algunos de estos proveedores tratan datos fuera de México. No vendo ni cedo tus datos a terceros.',
      '## Cuánto tiempo los conservo',
      'Los mensajes de contacto, hasta 24 meses después del último intercambio; los datos del boletín, hasta que te des de baja; los datos de compras, el tiempo que exija la ley fiscal.',
      '## Tus derechos ARCO',
      'Puedes acceder, rectificar, cancelar u oponerte al tratamiento de tus datos, limitar su uso o revocar tu consentimiento. Escríbeme desde la página de contacto indicando tu nombre, el derecho que quieres ejercer y un correo para responderte; contestaré en un plazo máximo de 20 días hábiles.',
      '## Cookies',
      'El uso de cookies y tecnologías similares se explica en la Política de cookies.',
      '## Cambios',
      'Cualquier cambio a este aviso se publicará en esta página.',
    ]],
    en: ['Privacy Notice', [
      'Youssef El Karmi, based in Mexico City, is the controller of the personal data collected on youssefelkarmi.tech, under Mexico’s Federal Law on the Protection of Personal Data Held by Private Parties (LFPDPPP) and, where applicable, the EU General Data Protection Regulation (GDPR).',
      '## What I collect',
      'Contact form: name, email address, company (optional), reason and message. Newsletter and downloads: email address and language. Account and purchases, if you sign up or buy in the shop: name, email and order details. Technical data: IP address (to prevent spam and abuse) and, only if you accept analytics cookies, aggregated browsing data from Google Analytics. I do not collect sensitive personal data.',
      '## Why I use it',
      'Necessary purposes: answering your messages, delivering what you buy or download, managing your account and protecting the site from spam. Purposes that need your consent: sending the newsletter and measuring site use with Google Analytics. You can unsubscribe from the newsletter at any time with the link in each email or by writing to me.',
      '## Who it is shared with',
      'Only with providers that run the service on my behalf: Hostinger (site and database hosting), Resend (email delivery), Cloudflare Turnstile (spam check on the contact form), Google Analytics (measurement, only with your consent) and Anthropic (if you use the chat assistant, your question is sent to generate the answer and is not stored on this site). Some of these providers process data outside Mexico. I do not sell or hand over your data to third parties.',
      '## How long I keep it',
      'Contact messages, up to 24 months after the last exchange; newsletter data, until you unsubscribe; purchase data, for as long as tax law requires.',
      '## Your rights',
      'You can access, correct, delete or object to the processing of your data, restrict its use or withdraw your consent. Write to me through the contact page with your name, the right you want to exercise and an email address for the reply; I will answer within 20 business days at most.',
      '## Cookies',
      'The use of cookies and similar technologies is explained in the Cookie Policy.',
      '## Changes',
      'Any change to this notice will be published on this page.',
    ]],
  },
  {
    slug: 'terminos-de-uso',
    es: ['Términos de uso', [
      'Al usar youssefelkarmi.tech aceptas estos términos.',
      '## Contenido',
      'Los artículos, guías y recursos son informativos y reflejan mi experiencia; no sustituyen una asesoría profesional adaptada a tu caso. Algunos artículos se redactan con apoyo de herramientas de IA y siempre los reviso antes de publicarlos; cuando es así, el artículo lo indica.',
      '## Propiedad intelectual',
      'Los textos y materiales del sitio están protegidos por derechos de autor. Puedes citarlos con un enlace a la fuente; para reproducirlos completos necesitas mi permiso. Las fotografías de stock se usan bajo la licencia de Unsplash.',
      '## Enlaces y servicios de terceros',
      'El sitio enlaza a sitios y servicios externos (por ejemplo, la agenda de reuniones). No controlo su contenido ni sus políticas.',
      '## Asistente de chat',
      'Si está disponible, el asistente responde con IA a partir de la información pública de este sitio. Puede equivocarse: confirma cualquier dato importante conmigo.',
      '## Ley aplicable',
      'Estos términos se rigen por las leyes de México. Cualquier controversia se resolverá ante los tribunales de la Ciudad de México.',
    ]],
    en: ['Terms of Use', [
      'By using youssefelkarmi.tech you accept these terms.',
      '## Content',
      'Articles, guides and resources are for information and reflect my own experience; they do not replace professional advice for your case. Some articles are drafted with the help of AI tools and I always review them before publishing; when that is the case, the article says so.',
      '## Intellectual property',
      'The texts and materials on this site are protected by copyright. You may quote them with a link to the source; reproducing them in full needs my permission. Stock photos are used under the Unsplash licence.',
      '## Third-party links and services',
      'The site links to external sites and services (for example, the meeting scheduler). I do not control their content or policies.',
      '## Chat assistant',
      'When available, the assistant answers with AI based on the public information on this site. It can make mistakes: please confirm anything important with me.',
      '## Governing law',
      'These terms are governed by the laws of Mexico. Any dispute will be settled before the courts of Mexico City.',
    ]],
  },
  {
    slug: 'politica-de-cookies',
    es: ['Política de cookies', [
      '## Cookies necesarias',
      'Se usan siempre porque el sitio no funciona sin ellas: la sesión de tu cuenta, tu preferencia de tema claro u oscuro y tu elección sobre cookies (guardadas en tu navegador), y la verificación anti-spam de Cloudflare Turnstile en el formulario de contacto.',
      '## Cookies de analítica',
      'Google Analytics 4 (cookies _ga y _ga_*, hasta 2 años) me ayuda a saber qué páginas se leen. Solo se activa si pulsas «Aceptar» en el aviso de cookies; si lo rechazas, no se carga.',
      '## Cómo cambiar tu elección',
      'Usa el enlace «Preferencias de cookies» al pie de cada página. Si retiras tu consentimiento, se borran las cookies de Google Analytics. También puedes eliminar las cookies desde la configuración de tu navegador.',
    ]],
    en: ['Cookie Policy', [
      '## Necessary cookies',
      'Always on, because the site does not work without them: your account session, your light or dark theme preference and your cookie choice (stored in your browser), and the Cloudflare Turnstile spam check on the contact form.',
      '## Analytics cookies',
      'Google Analytics 4 (cookies _ga and _ga_*, up to 2 years) helps me see which pages get read. It only loads if you click “Accept” on the cookie notice; if you reject it, it does not load.',
      '## How to change your choice',
      'Use the “Cookie settings” link at the bottom of every page. If you withdraw consent, the Google Analytics cookies are deleted. You can also delete cookies in your browser settings.',
    ]],
  },
  {
    slug: 'politica-de-reembolsos',
    es: ['Política de reembolsos', [
      'Los cursos y productos digitales tienen una garantía cuyo plazo se indica en cada producto. Para pedir un reembolso dentro de ese plazo, escríbeme desde la página de contacto con el correo de la compra.',
      'Al aprobarse un reembolso, el acceso al producto se revoca automáticamente. Esta política no limita los derechos que te otorga la Ley Federal de Protección al Consumidor.',
    ]],
    en: ['Refund Policy', [
      'Courses and digital products come with a guarantee whose period is shown on each product. To ask for a refund within that period, write to me through the contact page with the email used for the purchase.',
      'When a refund is approved, access to the product is revoked automatically. This policy does not limit your rights under Mexico’s Federal Consumer Protection Law.',
    ]],
  },
]

/** Texts from the first seed. A page is only rewritten while it still holds one of them. */
const OLD_MARKERS = [
  'pendiente de revisión legal',
  'pending legal review',
  'La analítica que usamos no utiliza cookies',
  'Our analytics does not use cookies',
]

export async function refreshLegalPages(payload: Payload): Promise<void> {
  for (const page of LEGAL) {
    const found = await payload.find({ collection: 'pages', where: { slug: { equals: page.slug } }, limit: 1, depth: 0, locale: 'es' })
    const doc: any = found.docs[0]
    if (!doc) continue
    for (const locale of ['es', 'en'] as const) {
      const cur: any = await payload.findByID({ collection: 'pages', id: doc.id, locale, fallbackLocale: false, depth: 0 })
      const text = JSON.stringify(cur?.content ?? '')
      if (!OLD_MARKERS.some((m) => text.includes(m))) continue
      const [title, body] = page[locale]
      await payload.update({ collection: 'pages', id: doc.id, locale, data: { title, content: richText(body) as any, _status: 'published' } as any })
      payload.logger.info(`Seed: legal page ${page.slug} updated (${locale})`)
    }
  }
}
