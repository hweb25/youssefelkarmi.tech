import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Rich } from '@/components/Rich'
import { Breadcrumbs, Img, JsonLd, SectionHead } from '@/components/ui'
import { getGlobal, getSettings, mediaOf } from '@/lib/data'
import { absolute, href, isLocale, t } from '@/lib/i18n'
import { breadcrumbSchema, graph, personId } from '@/lib/jsonld'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 3600
type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const about = await getGlobal('about-page', locale)
  return buildMetadata({ locale, path: '/about', title:
      {
        es: 'Sobre Youssef El Karmi: Senior Product Owner y consultor SEO en CDMX',
        en: 'About Youssef El Karmi: Senior Product Owner & SEO consultant, Mexico City',
        fr: 'À propos de Youssef El Karmi : Senior Product Owner et consultant SEO à Mexico',
      }[locale],
    description: {
      es: 'Senior Product Owner y consultor SEO en Ciudad de México: 12+ años en e-commerce, retail y búsqueda, 4 idiomas y resultados medibles. Trayectoria y método.',
      en: 'Senior Product Owner and SEO consultant in Mexico City: 12+ years in e-commerce, retail and search, 4 languages and measurable results. Background and method.',
      fr: 'Senior Product Owner et consultant SEO à Mexico : plus de 12 ans en e-commerce, retail et recherche, 4 langues, résultats mesurables. Parcours et méthode.',
    }[locale] || about.intro,
    meta: about.meta,
    type: 'profile',
  })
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
            {cv?.url ? (
              <div className="btn-row">
                <a className="btn" href={cv.url} download>
                  {d.downloadCv}
                </a>
              </div>
            ) : null}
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
            <Rich locale={locale} data={about.story} />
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
              <Link className="btn" href={href(locale, '/contact')}>
                {{ es: 'Contacto', en: 'Contact', fr: 'Contact' }[locale]}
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
