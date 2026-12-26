import type { Payload } from 'payload'

import { richText } from './richtext'

/* eslint-disable @typescript-eslint/no-explicit-any */

export type LegalPage = { slug: string; es: [string, string[]]; en: [string, string[]]; fr: [string, string[]] }

/**
 * Legal texts that describe what the site really does: contact and newsletter forms stored in
 * the site's own database, email sent through Zoho Mail, spam protection with Cloudflare Turnstile,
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
      'Solo con proveedores que prestan el servicio por mi cuenta: Hostinger (alojamiento del sitio y la base de datos), Zoho Mail (envío de correos), Cloudflare Turnstile (verificación anti-spam del formulario), Google Analytics (medición, solo con tu consentimiento) y Anthropic (IA: recibe lo que escribes en el asistente de chat para generar la respuesta y puede recibir el mensaje del formulario de contacto para redactar una primera respuesta). La conversación del chat solo se guarda en este sitio si dejas tu correo para que te contacte. Algunos de estos proveedores tratan datos fuera de México. No vendo ni cedo tus datos a terceros.',
      '## Cuánto tiempo los conservo',
      'Los mensajes de contacto y las conversaciones del chat guardadas, hasta 24 meses después del último intercambio; los datos del boletín, hasta que te des de baja; los datos de compras, el tiempo que exija la ley fiscal.',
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
      'Only with providers that run the service on my behalf: Hostinger (site and database hosting), Zoho Mail (email delivery), Cloudflare Turnstile (spam check on the contact form), Google Analytics (measurement, only with your consent) and Anthropic (AI: it receives what you type in the chat assistant to generate the answer, and may receive your contact form message to draft a first reply). The chat conversation is stored on this site only if you leave your email so I can contact you. Some of these providers process data outside Mexico. I do not sell or hand over your data to third parties.',
      '## How long I keep it',
      'Contact messages and stored chat conversations, up to 24 months after the last exchange; newsletter data, until you unsubscribe; purchase data, for as long as tax law requires.',
      '## Your rights',
      'You can access, correct, delete or object to the processing of your data, restrict its use or withdraw your consent. Write to me through the contact page with your name, the right you want to exercise and an email address for the reply; I will answer within 20 business days at most.',
      '## Cookies',
      'The use of cookies and similar technologies is explained in the Cookie Policy.',
      '## Changes',
      'Any change to this notice will be published on this page.',
    ]],
    fr: ['Politique de confidentialité', [
      'Youssef El Karmi, basé à Mexico (Mexique), est responsable du traitement des données personnelles collectées sur youssefelkarmi.tech, conformément à la loi fédérale mexicaine sur la protection des données personnelles détenues par des particuliers (LFPDPPP) et, le cas échéant, au Règlement général sur la protection des données (RGPD).',
      '## Les données que je collecte',
      'Formulaire de contact : nom, adresse e-mail, entreprise (facultatif), motif et message. Newsletter et téléchargements : adresse e-mail et langue. Compte et achats, si vous vous inscrivez ou achetez dans la boutique : nom, e-mail et détails de la commande. Données techniques : adresse IP (pour prévenir le spam et les abus) et, uniquement si vous acceptez les cookies d’analyse, des données de navigation agrégées de Google Analytics. Je ne collecte pas de données sensibles.',
      '## Pourquoi je les utilise',
      'Finalités nécessaires : répondre à vos messages, livrer ce que vous achetez ou téléchargez, gérer votre compte et protéger le site contre le spam. Finalités soumises à votre consentement : vous envoyer la newsletter et mesurer l’utilisation du site avec Google Analytics. Vous pouvez vous désabonner de la newsletter à tout moment grâce au lien présent dans chaque e-mail ou en m’écrivant.',
      '## Avec qui elles sont partagées',
      'Uniquement avec les prestataires qui fournissent le service pour mon compte : Hostinger (hébergement du site et de la base de données), Zoho Mail (envoi des e-mails), Cloudflare Turnstile (vérification anti-spam du formulaire de contact), Google Analytics (mesure, uniquement avec votre consentement) et Anthropic (IA : reçoit ce que vous écrivez dans l’assistant de discussion pour générer la réponse et peut recevoir le message du formulaire de contact pour rédiger une première réponse). La conversation n’est conservée sur ce site que si vous laissez votre e-mail pour que je vous contacte. Certains de ces prestataires traitent des données hors du Mexique. Je ne vends ni ne cède vos données à des tiers.',
      '## Combien de temps je les conserve',
      'Les messages de contact et les conversations conservées, jusqu’à 24 mois après le dernier échange ; les données de la newsletter, jusqu’à votre désabonnement ; les données d’achat, aussi longtemps que l’exige la loi fiscale.',
      '## Vos droits',
      'Vous pouvez accéder à vos données, les rectifier, les supprimer ou vous opposer à leur traitement, en limiter l’usage ou retirer votre consentement. Écrivez-moi via la page de contact en indiquant votre nom, le droit que vous souhaitez exercer et une adresse e-mail pour la réponse ; je répondrai dans un délai maximal de 20 jours ouvrés.',
      '## Cookies',
      'L’utilisation des cookies et technologies similaires est expliquée dans la Politique de cookies.',
      '## Modifications',
      'Toute modification de cette politique sera publiée sur cette page.',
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
    fr: ['Conditions d’utilisation', [
      'En utilisant youssefelkarmi.tech, vous acceptez ces conditions.',
      '## Contenu',
      'Les articles, guides et ressources sont informatifs et reflètent mon expérience ; ils ne remplacent pas un conseil professionnel adapté à votre situation. Certains articles sont rédigés avec l’aide d’outils d’IA et je les relis toujours avant publication ; dans ce cas, l’article l’indique.',
      '## Propriété intellectuelle',
      'Les textes et contenus du site sont protégés par le droit d’auteur. Vous pouvez les citer avec un lien vers la source ; leur reproduction intégrale nécessite mon autorisation. Les photos d’illustration sont utilisées sous la licence Unsplash.',
      '## Liens et services tiers',
      'Le site contient des liens vers des sites et services externes (par exemple, l’agenda de prise de rendez-vous). Je ne contrôle ni leur contenu ni leurs politiques.',
      '## Assistant de discussion',
      'Lorsqu’il est disponible, l’assistant répond avec l’IA à partir des informations publiques de ce site. Il peut se tromper : confirmez avec moi toute information importante.',
      '## Droit applicable',
      'Ces conditions sont régies par le droit mexicain. Tout litige sera porté devant les tribunaux de la ville de Mexico.',
    ]],
  },
  {
    slug: 'politica-de-cookies',
    es: ['Política de cookies', [
      '## Cookies necesarias',
      'Se usan siempre porque el sitio no funciona sin ellas: la sesión de tu cuenta, tu preferencia de tema claro u oscuro y tu elección sobre cookies (guardadas en tu navegador), y la verificación anti-spam de Cloudflare Turnstile en el formulario de contacto.',
      '## Cookies de analítica',
      'Google Analytics 4 (cookies _ga y _ga_*, hasta 2 años), cargado con Google Tag Manager, me ayuda a saber qué páginas se leen, en qué botones se hace clic y qué tan rápido carga el sitio. Nunca recibe lo que escribes en los formularios. Solo se activa si pulsas «Aceptar» en el aviso de cookies; si lo rechazas, no se carga.',
      '## Cómo cambiar tu elección',
      'Usa el enlace «Preferencias de cookies» al pie de cada página. Si retiras tu consentimiento, se borran las cookies de Google Analytics. También puedes eliminar las cookies desde la configuración de tu navegador.',
    ]],
    en: ['Cookie Policy', [
      '## Necessary cookies',
      'Always on, because the site does not work without them: your account session, your light or dark theme preference and your cookie choice (stored in your browser), and the Cloudflare Turnstile spam check on the contact form.',
      '## Analytics cookies',
      'Google Analytics 4 (cookies _ga and _ga_*, up to 2 years), loaded with Google Tag Manager, helps me see which pages get read, which buttons get clicked and how fast the site loads. It never receives what you type in forms. It only loads if you click “Accept” on the cookie notice; if you reject it, it does not load.',
      '## How to change your choice',
      'Use the “Cookie settings” link at the bottom of every page. If you withdraw consent, the Google Analytics cookies are deleted. You can also delete cookies in your browser settings.',
    ]],
    fr: ['Politique de cookies', [
      '## Cookies nécessaires',
      'Toujours actifs, car le site ne fonctionne pas sans eux : la session de votre compte, votre préférence de thème clair ou sombre et votre choix concernant les cookies (enregistrés dans votre navigateur), ainsi que la vérification anti-spam de Cloudflare Turnstile sur le formulaire de contact.',
      '## Cookies d’analyse',
      'Google Analytics 4 (cookies _ga et _ga_*, jusqu’à 2 ans), chargé avec Google Tag Manager, m’aide à savoir quelles pages sont lues, quels boutons sont utilisés et à quelle vitesse le site se charge. Il ne reçoit jamais ce que vous écrivez dans les formulaires. Il n’est chargé que si vous cliquez sur « Accepter » dans le bandeau cookies ; si vous refusez, il n’est pas chargé.',
      '## Modifier votre choix',
      'Utilisez le lien « Préférences de cookies » en bas de chaque page. Si vous retirez votre consentement, les cookies de Google Analytics sont supprimés. Vous pouvez aussi supprimer les cookies dans les réglages de votre navigateur.',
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
    fr: ['Politique de remboursement', [
      'Les cours et produits numériques bénéficient d’une garantie dont la durée est indiquée sur chaque produit. Pour demander un remboursement pendant cette période, écrivez-moi via la page de contact avec l’adresse e-mail utilisée pour l’achat.',
      'Lorsqu’un remboursement est accepté, l’accès au produit est automatiquement révoqué. Cette politique ne limite pas les droits que vous accorde la loi fédérale mexicaine de protection des consommateurs.',
    ]],
  },
]

/** Texts from the first seed. A page is only rewritten while it still holds one of them. */
const OLD_MARKERS = [
  'pendiente de revisión legal',
  'pending legal review',
  'La analítica que usamos no utiliza cookies',
  'Our analytics does not use cookies',
  // Cookie policy from before Google Tag Manager
  'hasta 2 años) me ayuda',
  'up to 2 years) helps',
  'jusqu’à 2 ans) m’aide',
  // Privacy policy from before mail moved to Zoho
  ' Resend (',
  // Privacy policy that said chats are never stored
  'y no se guarda en este sitio',
  'and is not stored on this site',
  'n’est pas conservée sur ce site',
]

export async function refreshLegalPages(payload: Payload): Promise<void> {
  for (const page of LEGAL) {
    const found = await payload.find({ collection: 'pages', where: { slug: { equals: page.slug } }, limit: 1, depth: 0, locale: 'es' })
    const doc: any = found.docs[0]
    if (!doc) continue
    for (const locale of ['es', 'en', 'fr'] as const) {
      const cur: any = await payload.findByID({ collection: 'pages', id: doc.id, locale, fallbackLocale: false, depth: 0 })
      const text = JSON.stringify(cur?.content ?? '')
      if (!OLD_MARKERS.some((m) => text.includes(m))) continue
      const [title, body] = page[locale]
      await payload.update({ collection: 'pages', id: doc.id, locale, data: { title, content: richText(body) as any, _status: 'published' } as any })
      payload.logger.info(`Seed: legal page ${page.slug} updated (${locale})`)
    }
  }
}
