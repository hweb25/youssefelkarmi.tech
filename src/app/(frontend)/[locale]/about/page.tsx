import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Rich } from '@/components/Rich'
import { Breadcrumbs, Img, JsonLd, SectionHead } from '@/components/ui'
import { getGlobal, getSettings, mediaOf } from '@/lib/data'
import { absolute, href, isLocale, t } from '@/lib/i18n'
import { breadcrumbSchema, graph, personId } from '@/lib/jsonld'
import { buildMetadata } from '@/lib/seo'
import { SERVICE_PAGES, servicePath } from '@/lib/service-pages'

export const revalidate = 3600
type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const about = await getGlobal('about-page', locale)
  return buildMetadata({ locale, path: '/about', title: `${about.title} | Youssef El Karmi`, description: about.intro, meta: about.meta, type: 'profile' })
}

export default async function About({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const d = t(locale)
  const [about, settings] = await Promise.all([getGlobal('about-page', locale), getSettings(locale)])
  const cv = mediaOf(settings.cv)
  const photo = mediaOf(settings.photo) ? settings.photo : null
  const crumbs = [
    { name: d.home, url: href(locale, '/') },
    { name: about.title, url: href(locale, '/about') },
  ]
  return (
    <>
      <div className="wrap">
        <div className={`page-head${photo ? ' page-head--photo' : ''}`}>
          <div>
            <Breadcrumbs items={crumbs} />
            <SectionHead as="h1" title={about.title} intro={about.intro} />
            <div className="btn-row">
              <Link className="btn btn--primary" href={settings.bookingUrl || href(locale, '/contact')}>
                {d.bookCall}
              </Link>
              {cv?.url ? (
                <a className="btn" href={cv.url} download>
                  {d.downloadCv}
                </a>
              ) : null}
            </div>
          </div>
          {photo ? (
            <div className="portrait portrait--about">
              <span className="portrait__blob" aria-hidden="true" />
              <div className="portrait__img">
                <Img media={photo} priority sizes="(max-width: 900px) 70vw, 380px" />
              </div>
            </div>
          ) : null}
        </div>
      </div>
      <section className="section">
        <div className="wrap article-layout">
          <div>
            <Rich data={about.story} />
            {about.mission ? (
              <>
                <h2>{d.mission}</h2>
                <p className="lead">{about.mission}</p>
              </>
            ) : null}
            {about.values?.length ? (
              <>
                <h2 style={{ marginTop: 48 }}>{d.values}</h2>
                <div className="pillars">
                  {about.values.map((v, i) => (
                    <div className="pillar" key={v.id}>
                      <span className="pillar__num">{String(i + 1).padStart(2, '0')}</span>
                      <h3>{v.title}</h3>
                      {v.text ? <p>{v.text}</p> : null}
                    </div>
                  ))}
                </div>
              </>
            ) : null}
            <h2 style={{ marginTop: 48 }}>{locale === 'es' ? 'Cómo puedo ayudarte' : 'How I can help'}</h2>
            <ul>
              {SERVICE_PAGES.map((sp) => (
                <li key={sp.cmsSlug}>
                  <Link href={href(locale, servicePath(locale, sp))}>{sp.copy[locale].title}</Link>
                  {': '}
                  {sp.copy[locale].metaDescription}
                </li>
              ))}
            </ul>
            {about.mentions?.length ? (
              <>
                <h2 style={{ marginTop: 48 }}>{d.mentions}</h2>
                <ul>
                  {about.mentions.map((m) => (
                    <li key={m.id}>
                      <strong>{m.outlet}</strong>
                      {m.title ? ' — ' : ''}
                      {m.url ? (
                        <a href={m.url} target="_blank" rel="noopener">
                          {m.title || m.url}
                        </a>
                      ) : (
                        m.title
                      )}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
          <aside className="article-aside">
            <div className="profile-card">
              {photo ? (
                <div className="profile-card__img">
                  <Img media={photo} size="thumb" sizes="72px" />
                </div>
              ) : null}
              <p className="profile-card__name">{settings.personName || 'Youssef El Karmi'}</p>
              {settings.jobTitle ? <p className="profile-card__role">{settings.jobTitle}</p> : null}
              <Link className="btn btn--primary" href={settings.bookingUrl || href(locale, '/contact')}>
                {d.bookCall}
              </Link>
              {settings.sameAs?.length ? (
                <p className="profile-card__links">
                  {settings.sameAs.map((x) => (
                    <a key={x.id} href={x.url} rel="me noopener" target="_blank">
                      {x.network}
                    </a>
                  ))}
                </p>
              ) : null}
            </div>
          </aside>
        </div>
        {Array.isArray(about.gallery) && about.gallery.length ? (
          <div className="wrap grid" style={{ marginTop: 48 }}>
            {about.gallery.map((g, i) => (
              <Img key={i} media={g} size="card" sizes="(max-width: 700px) 100vw, 400px" />
            ))}
          </div>
        ) : null}
      </section>
      <JsonLd
        data={graph(breadcrumbSchema(crumbs), {
          '@type': 'ProfilePage',
          url: absolute(href(locale, '/about')),
          mainEntity: { '@id': personId },
        })}
      />
    </>
  )
}
