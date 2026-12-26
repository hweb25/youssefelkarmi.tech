import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Breadcrumbs, JsonLd, ArtHead, SectionHead } from '@/components/ui'
import type { Service } from '@/payload-types'
import { getPayloadClient, getSettings } from '@/lib/data'
import { absolute, href, isLocale, t } from '@/lib/i18n'
import { breadcrumbSchema, graph, personId } from '@/lib/jsonld'
import { buildMetadata } from '@/lib/seo'
import { SERVICE_PAGES, servicePath } from '@/lib/service-pages'

export const revalidate = 3600
type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const d = t(locale)
  return buildMetadata({ locale, path: '/services', title: { es: 'Servicios de producto, SEO, e-commerce e IA | Youssef El Karmi', en: 'Product, SEO, e-commerce and AI services | Youssef El Karmi', fr: 'Services produit, SEO, e-commerce et IA | Youssef El Karmi' }[locale], description: d.servicesIntro })
}

export default async function Services({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const d = t(locale)
  const payload = await getPayloadClient()
  const [res, settings] = await Promise.all([
    payload.find({ collection: 'services', locale, where: { _status: { equals: 'published' } }, sort: 'order', limit: 20 }),
    getSettings(locale),
  ])
  const services = res.docs as Service[]
  const booking = settings.bookingUrl || href(locale, '/contact')
  const landing = (slug?: string | null) => SERVICE_PAGES.find((p) => p.cmsSlug === slug)
  const crumbs = [
    { name: d.home, url: href(locale, '/') },
    { name: d.servicesTitle, url: href(locale, '/services') },
  ]
  return (
    <div className="wrap">
      <ArtHead art="services" locale={locale}>
        <Breadcrumbs items={crumbs} />
        <SectionHead as="h1" title={d.servicesTitle} intro={d.servicesIntro} />
        <div className="btn-row">
          <Link className="btn btn--primary" href={booking}>
            {d.bookCall}
          </Link>
          {settings.linkedinServicesUrl ? (
            <a className="btn" href={settings.linkedinServicesUrl} target="_blank" rel="noopener">
              LinkedIn Services
            </a>
          ) : null}
        </div>
      </ArtHead>
      <div className="services">
        {services.map((s) => (
          <article key={s.id} className="service" id={s.slug ?? undefined}>
            <h2 style={{ fontSize: '1.6rem' }}>{landing(s.slug) ? <Link href={href(locale, servicePath(locale, landing(s.slug)!))}>{s.title}</Link> : s.title}</h2>
            <p>{s.summary}</p>
            {s.deliverables?.length ? (
              <ul>
                {s.deliverables.map((x) => (
                  <li key={x.id}>{x.text}</li>
                ))}
              </ul>
            ) : null}
            {landing(s.slug) ? (
              <ul className="svc-subs">
                {landing(s.slug)!.subs.map((sub) => (
                  <li key={sub.slug[locale]}>
                    <Link href={href(locale, servicePath(locale, landing(s.slug)!, sub))}>{sub.copy[locale].title}</Link>
                  </li>
                ))}
              </ul>
            ) : null}
            {s.priceFrom ? <p className="price">{s.priceFrom}</p> : null}
            <p style={{ margin: 0 }}>
              <Link className="btn btn--small" href={s.ctaUrl || booking}>
                {d.bookCall}
              </Link>
            </p>
          </article>
        ))}
      </div>
      <JsonLd
        data={graph(
          breadcrumbSchema(crumbs),
          ...services.map((s) => ({
            '@type': 'Service',
            name: s.title,
            description: s.summary,
            provider: { '@id': personId },
            url: landing(s.slug) ? absolute(href(locale, servicePath(locale, landing(s.slug)!))) : absolute(href(locale, '/services')) + `#${s.slug}`,
            areaServed: ['MX', 'ES', 'US', 'GB', 'CA'],
          })),
        )}
      />
    </div>
  )
}
