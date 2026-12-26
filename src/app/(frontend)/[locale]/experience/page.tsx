import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Breadcrumbs, Img, JsonLd, ArtHead, SectionHead } from '@/components/ui'
import type { CaseStudy, ExperienceItem } from '@/payload-types'
import { getGlobal, getPayloadClient, getSettings } from '@/lib/data'
import { href, isLocale, langTag, t, type Locale } from '@/lib/i18n'
import { breadcrumbSchema, graph } from '@/lib/jsonld'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 3600
type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const d = t(locale)
  return buildMetadata({ locale, path: '/experience', title: `${d.experienceTitle} | Youssef El Karmi`, description: d.experienceMeta })
}

const monthYear = (iso: string | null | undefined, locale: Locale) =>
  iso ? new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : langTag[locale], { year: 'numeric', timeZone: 'UTC' }).format(new Date(iso)) : ''

export default async function Experience({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const d = t(locale)
  const payload = await getPayloadClient()
  const [items, cases, about, settings] = await Promise.all([
    payload.find({ collection: 'experience-items', locale, sort: '-startDate', limit: 50, depth: 1 }),
    payload.find({ collection: 'case-studies', locale, where: { _status: { equals: 'published' } }, sort: 'order', limit: 20, depth: 1 }),
    getGlobal('about-page', locale),
    getSettings(locale),
  ])
  const crumbs = [
    { name: d.home, url: href(locale, '/') },
    { name: d.experienceTitle, url: href(locale, '/experience') },
  ]

  return (
    <div className="wrap">
      <ArtHead art="experience" locale={locale} className="page-head--violet">
        <Breadcrumbs items={crumbs} />
        <SectionHead as="h1" title={d.experienceTitle} intro={d.experienceIntro} />
        <Link className="btn btn--primary" href={settings.bookingUrl || href(locale, '/contact')}>
          {d.bookCall}
        </Link>
      </ArtHead>

      {items.docs.length ? (
        <section className="section">
          <h2 className="sr-only">{{ es: 'Trayectoria', en: 'Roles', fr: 'Postes' }[locale]}</h2>
          <ol className="timeline">
            {(items.docs as ExperienceItem[]).map((it) => (
              <li key={it.id}>
                <h3>{it.role}</h3>
                <p className="meta">
                  {it.employer ? <strong>{it.employer}</strong> : null}
                  {it.employer ? ' · ' : ''}
                  {it.location ? `${it.location} · ` : ''}{monthYear(it.startDate, locale)} – {it.endDate ? monthYear(it.endDate, locale) : d.present}
                </p>
                {it.summary ? <p>{it.summary}</p> : null}
                {it.highlights?.length ? (
                  <ul>
                    {it.highlights.map((h) => (
                      <li key={h.id}>{h.text}</li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {cases.docs.length ? (
        <section className="section">
          <SectionHead title={d.caseStudies} />
          {(cases.docs as CaseStudy[]).map((c) => (
            <article key={c.id} className="case" id={c.slug ?? undefined}>
              <div>
                <h3>{c.title}</h3>
                {c.client ? <p className="eyebrow">{c.client}</p> : null}
                <p>
                  <strong>{d.problem}.</strong> {c.problem}
                </p>
                <p>
                  <strong>{d.approach}.</strong> {c.approach}
                </p>
              </div>
              <div>
                {c.results?.length ? (
                  <div className="results" aria-label={d.results}>
                    {c.results.map((r) => (
                      <div key={r.id}>
                        <b>{r.value}</b>
                        <span>{r.label}</span>
                      </div>
                    ))}
                  </div>
                ) : null}
                <Img media={c.image} size="card" sizes="(max-width: 760px) 100vw, 560px" />
              </div>
            </article>
          ))}
        </section>
      ) : null}

      {about.skills?.length ? (
        <section className="section">
          <SectionHead title={d.skills} />
          {about.skills.map((s) => (
            <div key={s.id} style={{ marginBottom: 24 }}>
              <h3>{s.group}</h3>
              <ul className="tags">
                {s.items.split(',').map((x) => (
                  <li key={x}>{x.trim()}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      ) : null}

      {about.certifications?.length ? (
        <section className="section">
          <SectionHead title={d.certifications} />
          <ul>
            {about.certifications.map((c) => (
              <li key={c.id}>
                {c.url ? (
                  <a href={c.url} target="_blank" rel="noopener">
                    {c.name}
                  </a>
                ) : (
                  c.name
                )}
                {c.issuer ? ` — ${c.issuer}` : ''}
                {c.year ? ` (${c.year})` : ''}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <JsonLd data={graph(breadcrumbSchema(crumbs))} />
    </div>
  )
}
