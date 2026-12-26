import Link from 'next/link'
import { notFound } from 'next/navigation'
import Script from 'next/script'

import { ContactForm } from '@/components/Forms'
import { Breadcrumbs, JsonLd, ArtHead, SectionHead } from '@/components/ui'
import { getSettings } from '@/lib/data'
import { href, isLocale, t } from '@/lib/i18n'
import { breadcrumbSchema, graph } from '@/lib/jsonld'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 3600
type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const d = t(locale)
  return buildMetadata({ locale, path: '/contact', title: { es: 'Contacto: Product Owner y consultor SEO | Youssef El Karmi', en: 'Contact a Product Owner and SEO consultant | Youssef El Karmi', fr: 'Contacter un Product Owner et consultant SEO | Youssef El Karmi' }[locale], description: d.contactMeta })
}

export default async function Contact({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const d = t(locale)
  const s = await getSettings(locale)
  const turnstile = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
  const crumbs = [
    { name: d.home, url: href(locale, '/') },
    { name: d.contactTitle, url: href(locale, '/contact') },
  ]
  return (
    <div className="wrap">
      <ArtHead art="contact" locale={locale} className="page-head--ochre">
        <Breadcrumbs items={crumbs} />
        <SectionHead as="h1" title={d.contactTitle} intro={d.contactIntro} />
      </ArtHead>
      <div className="contact-grid">
        <ContactForm locale={locale} d={d} turnstileSiteKey={turnstile} />
        <aside className="contact-side">
          {s.bookingUrl ? (
            <div className="box" style={{ margin: 0 }}>
              <h2>{d.bookCall}</h2>
              <Link className="btn btn--primary" href={s.bookingUrl}>
                Cal.com →
              </Link>
            </div>
          ) : null}
          {s.whatsapp ? (
            <a className="btn" href={`https://wa.me/${s.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener">
              {d.whatsapp}
            </a>
          ) : null}
          {s.contactEmail || s.sameAs?.length ? (
            <div>
              <p className="eyebrow">{d.orWrite}</p>
              {s.contactEmail ? (
                <p>
                  <a href={`mailto:${s.contactEmail}`}>{s.contactEmail}</a>
                </p>
              ) : null}
              <ul className="tags">
                {(s.sameAs ?? []).map((x) => (
                  <li key={x.id}>
                    <a href={x.url} target="_blank" rel="me noopener">
                      {x.network}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>
      </div>
      {turnstile ? <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" /> : null}
      <JsonLd data={graph(breadcrumbSchema(crumbs), { '@type': 'ContactPage', name: d.contactTitle })} />
    </div>
  )
}
