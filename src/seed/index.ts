import type { Payload } from 'payload'

import { refreshAboutStory } from './about'
import { attachArticleCovers, ensureStarterPosts, repairSpanishSkillGroups } from './posts'
import { richText } from './richtext'

/* eslint-disable @typescript-eslint/no-explicit-any */
type Loc = 'es' | 'en'

const pillars: { slug: string; es: string; en: string; esD: string; enD: string }[] = [
  { slug: 'product-management', es: 'Product Management', en: 'Product Management', esD: 'Estrategia, discovery, PRDs y roadmaps para equipos de producto.', enD: 'Strategy, discovery, PRDs and roadmaps for product teams.' },
  { slug: 'ecommerce', es: 'E-commerce', en: 'E-commerce', esD: 'Crecimiento, conversión y operación de tiendas en línea.', enD: 'Growth, conversion and operations for online stores.' },
  { slug: 'seo-geo', es: 'SEO y GEO', en: 'SEO & GEO', esD: 'Posicionamiento en Google y en motores de respuesta con IA.', enD: 'Ranking on Google and in AI answer engines.' },
  { slug: 'ia-para-negocios', es: 'IA para negocios', en: 'AI for business', esD: 'Casos de uso prácticos de IA para vender y operar mejor.', enD: 'Practical AI use cases to sell and operate better.' },
  { slug: 'crm-lealtad', es: 'CRM y lealtad', en: 'CRM & loyalty', esD: 'Retención, CRM y programas de lealtad que generan recompra.', enD: 'Retention, CRM and loyalty programs that drive repeat purchases.' },
]

const legal: { slug: string; es: [string, string[]]; en: [string, string[]] }[] = [
  {
    slug: 'aviso-de-privacidad',
    es: ['Aviso de privacidad', [
      'Este aviso describe cómo Youssef El Karmi, responsable del sitio youssefelkarmi.tech, trata tus datos personales conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP) y, cuando aplica, el Reglamento General de Protección de Datos (RGPD).',
      '## Datos que recopilamos',
      'Nombre, correo electrónico y el contenido de los mensajes que envías mediante formularios; datos de cuenta y compras cuando te registras o compras; y datos técnicos básicos de navegación.',
      '## Finalidades',
      'Responder tus solicitudes, enviarte el boletín si te suscribes, entregar productos y cursos adquiridos, y mejorar el sitio.',
      '## Tus derechos ARCO',
      'Puedes acceder, rectificar, cancelar u oponerte al tratamiento de tus datos, así como retirar tu consentimiento, escribiendo desde la página de contacto.',
      'Este texto es una versión inicial pendiente de revisión legal.',
    ]],
    en: ['Privacy Notice', [
      'This notice explains how Youssef El Karmi, who runs youssefelkarmi.tech, processes your personal data under Mexico’s Federal Law on the Protection of Personal Data (LFPDPPP) and, where applicable, the GDPR.',
      '## Data we collect',
      'Name, email address and the content of messages you send through forms; account and purchase data when you sign up or buy; and basic technical browsing data.',
      '## Purposes',
      'Answering your requests, sending the newsletter if you subscribe, delivering purchased products and courses, and improving the site.',
      '## Your rights',
      'You can access, correct, delete or object to the processing of your data, and withdraw consent, by writing through the contact page.',
      'This text is an initial version pending legal review.',
    ]],
  },
  {
    slug: 'terminos-de-uso',
    es: ['Términos de uso', ['Al usar este sitio aceptas estos términos. El contenido es informativo y está protegido por derechos de autor; no puede reproducirse sin permiso.', 'Este texto es una versión inicial pendiente de revisión legal.']],
    en: ['Terms of Use', ['By using this site you accept these terms. Content is informational and protected by copyright; it may not be reproduced without permission.', 'This text is an initial version pending legal review.']],
  },
  {
    slug: 'politica-de-cookies',
    es: ['Política de cookies', ['Usamos solo cookies necesarias para el funcionamiento del sitio y de tu cuenta. La analítica que usamos no utiliza cookies. Si en el futuro se añaden cookies de analítica o marketing, se cargarán solo con tu consentimiento.']],
    en: ['Cookie Policy', ['We only use cookies required for the site and your account to work. Our analytics does not use cookies. If analytics or marketing cookies are added later, they will only load with your consent.']],
  },
  {
    slug: 'politica-de-reembolsos',
    es: ['Política de reembolsos', ['Los cursos y productos digitales cuentan con una garantía cuyo plazo se indica en cada producto. Al aprobarse un reembolso, el acceso al producto se revoca automáticamente.', 'Este texto es una versión inicial pendiente de revisión legal.']],
    en: ['Refund Policy', ['Courses and digital products come with a guarantee whose period is shown on each product. When a refund is approved, access to the product is revoked automatically.', 'This text is an initial version pending legal review.']],
  },
]

const services: { slug: string; es: [string, string]; en: [string, string] }[] = [
  { slug: 'consultoria-de-producto', es: ['Consultoría de producto', 'Estrategia de producto, discovery, PRDs y priorización de roadmap para equipos que necesitan avanzar con claridad.'], en: ['Product consulting', 'Product strategy, discovery, PRDs and roadmap prioritisation for teams that need to move with clarity.'] },
  { slug: 'seo-y-geo', es: ['SEO y GEO', 'Auditoría técnica, estrategia de contenido y optimización para aparecer en Google y en respuestas de IA.'], en: ['SEO & GEO', 'Technical audits, content strategy and optimisation to show up on Google and in AI answers.'] },
  { slug: 'ecommerce-y-crm', es: ['E-commerce y CRM', 'Conversión, retención y programas de lealtad para tiendas en línea.'], en: ['E-commerce & CRM', 'Conversion, retention and loyalty programs for online stores.'] },
  { slug: 'web-y-software', es: ['Web y software', 'Sitios rápidos y productos digitales construidos con Next.js, Payload CMS e IA.'], en: ['Web & software', 'Fast websites and digital products built with Next.js, Payload CMS and AI.'] },
]

/**
 * The first seed wrote EN pillar rows with fresh ids, which dropped the ES titles.
 * Refill any empty ES pillar title/text from the defaults (only where still empty).
 */
async function repairHomePillars(payload: Payload): Promise<void> {
  const es: any = await payload.findGlobal({ slug: 'home-page', locale: 'es', fallbackLocale: false, depth: 0 })
  const rows: any[] = es?.pillars ?? []
  if (!rows.length || rows.every((r) => r.title)) return
  const en: any = await payload.findGlobal({ slug: 'home-page', locale: 'en', fallbackLocale: false, depth: 0 })
  const enRows: any[] = en?.pillars ?? []
  const fixed = rows.map((r, i) => {
    if (r.title) return r
    const byEn = pillars.find((p) => p.en === enRows[i]?.title) ?? pillars[i]
    return { ...r, title: byEn?.es ?? r.title, text: r.text || byEn?.esD }
  })
  await payload.updateGlobal({ slug: 'home-page', locale: 'es', data: { pillars: fixed } as any })
  payload.logger.info('Seed: repaired Spanish home pillars')
}

export async function seed(payload: Payload): Promise<void> {
  try {
    // Make sure there is always an Owner (accounts created before roles existed).
    const owners = await payload.count({ collection: 'users', where: { roles: { contains: 'owner' } } })
    if (owners.totalDocs === 0) {
      const first = await payload.find({ collection: 'users', sort: 'createdAt', limit: 1 })
      if (first.docs[0]) {
        await payload.update({ collection: 'users', id: first.docs[0].id, data: { roles: ['owner'] } })
        payload.logger.info(`Seed: ${first.docs[0].email} promoted to owner`)
      }
    }

    const settings: any = await payload.findGlobal({ slug: 'site-settings', locale: 'es', fallbackLocale: false })
    if (settings?.tagline) {
      await repairHomePillars(payload)
      for (const step of [repairSpanishSkillGroups, ensureStarterPosts, attachArticleCovers, refreshAboutStory]) {
        try {
          await step(payload)
        } catch (err) {
          payload.logger.error({ err }, `Seed step ${step.name} failed`)
        }
      }
      return // already seeded
    }

    payload.logger.info('Seed: creating default content')

    const g = async (slug: any, data: Record<Loc, any>) => {
      for (const locale of ['es', 'en'] as Loc[]) await payload.updateGlobal({ slug, locale, data: data[locale] })
    }

    await g('site-settings', {
      es: {
        siteName: 'Youssef El Karmi',
        tagline: 'Producto, e-commerce, SEO e IA para negocios',
        defaultDescription: 'Ideas, cursos y consultoría sobre Product Management, e-commerce, SEO, GEO e IA aplicada a negocios.',
        personName: 'Youssef El Karmi',
        jobTitle: 'Consultor de producto, e-commerce y SEO',
        shortBio: 'Ayudo a equipos y empresas a crecer con mejores productos, SEO y el uso práctico de la IA.',
      },
      en: {
        tagline: 'Product, e-commerce, SEO and AI for business',
        defaultDescription: 'Ideas, courses and consulting on Product Management, e-commerce, SEO, GEO and AI applied to business.',
        jobTitle: 'Product, e-commerce and SEO consultant',
        shortBio: 'I help teams and companies grow with better products, SEO and practical use of AI.',
      },
    })

    const cats: Record<string, number | string> = {}
    for (const [i, p] of pillars.entries()) {
      const doc = await payload.create({ collection: 'categories', locale: 'es', data: { title: p.es, slug: p.slug, description: p.esD, order: i } })
      await payload.update({ collection: 'categories', id: doc.id, locale: 'en', data: { title: p.en, description: p.enD } })
      cats[p.slug] = doc.id
    }

    for (const l of legal) {
      const doc = await payload.create({
        collection: 'pages',
        locale: 'es',
        data: { title: l.es[0], slug: l.slug, kind: 'legal', content: richText(l.es[1]) as any, _status: 'published' },
      })
      await payload.update({ collection: 'pages', id: doc.id, locale: 'en', data: { title: l.en[0], content: richText(l.en[1]) as any, _status: 'published' } })
    }

    for (const [i, s] of services.entries()) {
      const doc = await payload.create({ collection: 'services', locale: 'es', data: { title: s.es[0], summary: s.es[1], slug: s.slug, order: i, _status: 'published' } })
      await payload.update({ collection: 'services', id: doc.id, locale: 'en', data: { title: s.en[0], summary: s.en[1], _status: 'published' } })
    }

    // Array rows are shared across locales: write ES first, then EN onto the same row ids.
    const homeEs: any = await payload.updateGlobal({
      slug: 'home-page',
      locale: 'es',
      data: {
        eyebrow: 'Youssef El Karmi',
        heroTitle: 'Producto, e-commerce y SEO para negocios que quieren crecer con IA',
        heroText: 'Artículos, cursos y consultoría práctica para construir mejores productos, vender más en línea y aparecer en Google y en las respuestas de la IA.',
        primaryCta: { label: 'Leer el blog', href: '/blog' },
        secondaryCta: { label: 'Trabajemos juntos', href: '/services' },
        pillars: pillars.map((p) => ({ title: p.es, text: p.esD, category: cats[p.slug] })),
      } as any,
    })
    await payload.updateGlobal({
      slug: 'home-page',
      locale: 'en',
      data: {
        eyebrow: 'Youssef El Karmi',
        heroTitle: 'Product, e-commerce and SEO for businesses that want to grow with AI',
        heroText: 'Practical articles, courses and consulting to build better products, sell more online and show up on Google and in AI answers.',
        primaryCta: { label: 'Read the blog', href: '/blog' },
        secondaryCta: { label: 'Work with me', href: '/services' },
        pillars: (homeEs.pillars ?? []).map((row: any, i: number) => ({ id: row.id, category: row.category, title: pillars[i]?.en, text: pillars[i]?.enD })),
      } as any,
    })

    await g('about-page', {
      es: {
        title: 'Sobre mí',
        intro: 'Soy Youssef El Karmi. Trabajo en la intersección de producto, e-commerce, SEO e inteligencia artificial.',
        mission: 'Hacer que la estrategia digital sea clara, medible y útil para cualquier negocio.',
        story: richText(['Aquí va tu historia: de dónde vienes, qué has construido y por qué haces lo que haces. Edita este texto en el panel de administración.']) as any,
      },
      en: {
        title: 'About me',
        intro: 'I’m Youssef El Karmi. I work where product, e-commerce, SEO and artificial intelligence meet.',
        mission: 'Make digital strategy clear, measurable and useful for any business.',
        story: richText(['Your story goes here: where you come from, what you have built and why you do what you do. Edit this text in the admin panel.']) as any,
      },
    })

    const nav = (loc: Loc) => {
      const t = (es: string, en: string) => (loc === 'es' ? es : en)
      return {
        header: [
          { label: t('Sobre mí', 'About'), href: '/about' },
          { label: t('Experiencia', 'Experience'), href: '/experience' },
          {
            label: 'Blog',
            href: '/blog',
            children: pillars.map((p) => ({ label: loc === 'es' ? p.es : p.en, href: `/blog/category/${p.slug}`, description: loc === 'es' ? p.esD : p.enD })),
          },
          { label: t('Servicios', 'Services'), href: '/services' },
          { label: t('Tienda', 'Shop'), href: '/shop' },
        ],
        headerCta: { label: t('Contacto', 'Contact'), href: '/contact' },
        footerColumns: [
          {
            title: t('Sitio', 'Site'),
            links: [
              { label: t('Sobre mí', 'About'), href: '/about' },
              { label: t('Experiencia', 'Experience'), href: '/experience' },
              { label: 'Blog', href: '/blog' },
              { label: t('Servicios', 'Services'), href: '/services' },
              { label: t('Contacto', 'Contact'), href: '/contact' },
            ],
          },
          {
            title: t('Temas', 'Topics'),
            links: pillars.map((p) => ({ label: loc === 'es' ? p.es : p.en, href: `/blog/category/${p.slug}` })),
          },
          {
            title: 'Legal',
            links: legal.map((l) => ({ label: loc === 'es' ? l.es[0] : l.en[0], href: `/${l.slug}` })),
          },
        ],
      }
    }
    // Header/footer arrays are not localized as a whole; labels are. Write ES first, then EN labels by row id.
    const navEs = await payload.updateGlobal({ slug: 'navigation', locale: 'es', data: nav('es') as any })
    const navEn = nav('en')
    const withIds = (src: any[], target: any[]): any[] =>
      src.map((row, i) => ({
        ...target[i],
        id: row.id,
        ...(row.children ? { children: withIds(row.children, target[i].children ?? []) } : {}),
        ...(row.links ? { links: withIds(row.links, target[i].links ?? []) } : {}),
      }))
    await payload.updateGlobal({
      slug: 'navigation',
      locale: 'en',
      data: {
        header: withIds((navEs as any).header ?? [], navEn.header),
        headerCta: navEn.headerCta,
        footerColumns: withIds((navEs as any).footerColumns ?? [], navEn.footerColumns),
      } as any,
    })

    payload.logger.info('Seed: done')
  } catch (err) {
    payload.logger.error({ err }, 'Seed failed')
  }
}
