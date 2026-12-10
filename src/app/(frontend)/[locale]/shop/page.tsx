import { notFound } from 'next/navigation'

import { LeadMagnetForm, NewsletterForm } from '@/components/Forms'
import { ArtHead, Breadcrumbs, Img, SectionHead } from '@/components/ui'
import type { LeadMagnet } from '@/payload-types'
import { getPayloadClient } from '@/lib/data'
import { href, isLocale, t } from '@/lib/i18n'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 3600
type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const d = t(locale)
  return buildMetadata({ locale, path: '/shop', title: `${d.shopTitle} | Youssef El Karmi`, description: d.shopIntro, noindex: true })
}

/** Phase 2 (BRD §6) adds courses, products and checkout. Until then: free downloads and launch list. */
export default async function Shop({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const d = t(locale)
  const payload = await getPayloadClient()
  const magnets = (await payload.find({ collection: 'lead-magnets', locale, where: { active: { equals: true } }, limit: 12, depth: 1 }))
    .docs as LeadMagnet[]
  return (
    <div className="wrap">
      <ArtHead art="shop" locale={locale}>
        <Breadcrumbs
          items={[
            { name: d.home, url: href(locale, '/') },
            { name: d.shopTitle, url: href(locale, '/shop') },
          ]}
        />
        <SectionHead as="h1" title={d.shopTitle} intro={d.shopIntro} />
      </ArtHead>
      <div className="callout">
        <div>
          <h2>{d.shopSoon}</h2>
        </div>
        <NewsletterForm locale={locale} d={d} source="shop-launch" />
      </div>
      {magnets.length ? (
        <section className="section">
          <SectionHead title={d.downloadFree} />
          <div className="grid">
            {magnets.map((m) => (
              <article key={m.id} className="card">
                {m.cover ? (
                  <div className="card__media">
                    <Img media={m.cover} size="card" sizes="(max-width: 700px) 100vw, 400px" />
                  </div>
                ) : null}
                <div className="card__body">
                  <h3 className="card__title">{m.title}</h3>
                  {m.description ? <p className="card__text">{m.description}</p> : null}
                  <LeadMagnetForm locale={locale} d={d} slug={m.slug ?? ''} />
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  )
}
