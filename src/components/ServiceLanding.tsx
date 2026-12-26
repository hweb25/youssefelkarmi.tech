import Link from 'next/link'

import type { ArtKind } from '@/components/SectionArt'
import { ArtHead, Breadcrumbs, JsonLd } from '@/components/ui'
import { absolute, href, langTag, type Locale, t } from '@/lib/i18n'
import { breadcrumbSchema, graph, personId } from '@/lib/jsonld'
import { getCategories, getPosts } from '@/lib/data'
import { categoriesForService, ENGAGEMENT, SERVICE_PAGES, servicePath, type ServicePage, type SubService } from '@/lib/service-pages'

const SERVICE_ART: Record<string, ArtKind> = {
  'consultoria-de-producto': 'product',
  'seo-y-geo': 'seo',
  'ecommerce-y-crm': 'ecommerce',
  'web-y-software': 'web',
}

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

/** One landing page for a service or subservice: answer first, then proof, process and FAQ. */
export async function ServiceLanding({ locale, service, sub, bookingUrl }: { locale: Locale; service: ServicePage; sub?: SubService; bookingUrl?: string | null }) {
  const d = t(locale)
  const tr = (es: string, en: string, fr: string) => ({ es, en, fr })[locale]
  const c = (sub ?? service).copy[locale]
  const path = servicePath(locale, service, sub)
  const url = absolute(href(locale, path))
  const booking = bookingUrl || href(locale, '/contact')
  const crumbs = [
    { name: d.home, url: href(locale, '/') },
    { name: d.servicesTitle, url: href(locale, '/services') },
    { name: service.copy[locale].title, url: href(locale, servicePath(locale, service)) },
    ...(sub ? [{ name: c.title, url: href(locale, path) }] : []),
  ]
  const siblings = sub ? service.subs.filter((s) => s !== sub) : service.subs
  const others = SERVICE_PAGES.filter((s) => s !== service)
  const eng = ENGAGEMENT[locale]
  // Latest articles from the blog categories that match this service.
  const wanted = categoriesForService(service)
  const cats = wanted.length ? (await getCategories(locale)).filter((cat) => wanted.includes(String(cat.slug))) : []
  // Every article of the matching categories: three as cards, the rest as a list, so each guide is
  // linked from its service page.
  const allArticles = (
    await Promise.all(cats.map((cat) => getPosts(locale, { category: cat.id, limit: 300 }).then((r) => r.docs)))
  )
    .flat()
    .filter((a, i, arr) => arr.findIndex((b) => b.id === a.id) === i)
    .sort((a, b) => String(b.publishedAt ?? '').localeCompare(String(a.publishedAt ?? '')))
  const articles = allArticles.slice(0, 3)
  const moreArticles = allArticles.slice(3)
  const L = {
    forWho: tr('¿Para quién es?', 'Who is it for?', 'Pour qui ?'),
    deliverables: tr('Qué incluye', "What's included", 'Ce qui est inclus'),
    process: tr('Cómo trabajo', 'How I work', 'Ma méthode'),
    proof: tr('Experiencia comprobable', 'Proven experience', 'Expérience prouvée'),
    subs: sub ? tr('Servicios relacionados', 'Related services', 'Services liés') : tr('Especialidades de este servicio', 'Specialties within this service', 'Spécialités de ce service'),
    faq: tr('Preguntas frecuentes', 'Frequently asked questions', 'Questions fréquentes'),
    others: tr('Otros servicios', 'Other services', 'Autres services'),
    contact: tr('Escríbeme', 'Get in touch', 'Écrivez-moi'),
    cta:
      c.cta ??
      tr(
        `¿Hablamos de ${c.title.toLowerCase()}?`,
        `Shall we talk about ${c.title.charAt(0).toLowerCase()}${c.title.slice(1)}?`,
        `Parlons de votre projet : ${c.title.charAt(0).toLowerCase()}${c.title.slice(1)}`,
      ),
    ctaText: tr('Cuéntame tu reto y te respondo con una propuesta clara.', 'Tell me about your challenge and I will reply with a clear proposal.', 'Parlez-moi de votre défi et je vous répondrai avec une proposition claire.'),
  }

  return (
    <div className="wrap">
      <ArtHead art={SERVICE_ART[service.cmsSlug] ?? 'services'} locale={locale}>
        <Breadcrumbs items={crumbs} />
        <header className="section-head">
          <h1>{c.title}</h1>
          <p className="lead answer-lead">{c.answer}</p>
        </header>
        <div className="btn-row">
          <Link className="btn btn--primary" href={booking}>
            {d.bookCall} <Arrow />
          </Link>
          <Link className="btn" href={href(locale, '/contact')}>
            {L.contact}
          </Link>
        </div>
      </ArtHead>

      <div className="lp">
        <section className="lp__block" aria-labelledby="lp-who">
          <h2 id="lp-who">{L.forWho}</h2>
          <ul className="lp__checks">
            {c.forWho.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>

        <section className="lp__block" aria-labelledby="lp-inc">
          <h2 id="lp-inc">{L.deliverables}</h2>
          <ul className="lp__checks">
            {c.deliverables.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="section" aria-labelledby="lp-process">
        <h2 id="lp-process">{L.process}</h2>
        <ol className="lp__steps">
          {c.process.map((s, i) => (
            <li key={s.name}>
              <span className="lp__num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {c.guide?.length ? (
        <section className="section prose lp__guide">
          {c.guide.map((g) => (
            <div key={g.h}>
              <h2>{g.h}</h2>
              {g.p.map((x) => (
                <p key={x.slice(0, 40)}>{x}</p>
              ))}
            </div>
          ))}
        </section>
      ) : null}

      <section className="lp__proof" aria-labelledby="lp-proof">
        <h2 id="lp-proof">{L.proof}</h2>
        <ul>
          {c.proof.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <p className="meta">
          <Link href={href(locale, '/experience')}>{d.experienceTitle} →</Link>
        </p>
      </section>

      <section className="section" aria-labelledby="lp-eng">
        <h2 id="lp-eng">{eng.title}</h2>
        <ul className="lp__modes">
          {eng.items.map((m) => (
            <li key={m.name}>
              <strong>{m.name}</strong>
              <span>{m.text}</span>
            </li>
          ))}
        </ul>
      </section>

      {siblings.length ? (
        <section className="lp__related" aria-labelledby="lp-subs">
          <h2 id="lp-subs">{L.subs}</h2>
          <ul className="topics">
            {siblings.map((s, i) => (
              <li key={s.slug[locale]}>
                <Link className={`topic tone-${(i % 4) + 1}`} href={href(locale, servicePath(locale, service, s))}>
                  <h3>{s.copy[locale].title}</h3>
                  <p>{s.copy[locale].metaDescription}</p>
                  <span className="more">
                    {tr('Ver más', 'Learn more', 'En savoir plus')} <Arrow />
                  </span>
                </Link>
              </li>
            ))}
            {sub ? (
              <li>
                <Link className="topic tone-2" href={href(locale, servicePath(locale, service))}>
                  <h3>{service.copy[locale].title}</h3>
                  <p>{service.copy[locale].metaDescription}</p>
                  <span className="more">
                    {tr('Ver servicio', 'See service', 'Voir le service')} <Arrow />
                  </span>
                </Link>
              </li>
            ) : null}
          </ul>
        </section>
      ) : null}

      {articles.length ? (
        <section className="lp__related" aria-labelledby="lp-articles">
          <h2 id="lp-articles">{tr('Artículos relacionados', 'Related articles', 'Articles liés')}</h2>
          <ul className="topics">
            {articles.map((a, i) => (
              <li key={a.slug}>
                <Link className={`topic tone-${(i % 4) + 1}`} href={href(locale, `/blog/${a.slug}`)}>
                  <h3>{a.title}</h3>
                  {a.excerpt ? <p>{a.excerpt}</p> : null}
                  <span className="more">
                    {tr('Leer artículo', 'Read article', 'Lire l’article')} <Arrow />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {moreArticles.length ? (
            <>
              <h3 className="related-more__title">{tr('Más guías sobre este tema', 'More guides on this topic', 'Autres guides sur ce thème')}</h3>
              <ul className="related-more">
                {moreArticles.map((a) => (
                  <li key={a.slug}>
                    <Link href={href(locale, `/blog/${a.slug}`)}>{a.title}</Link>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </section>
      ) : null}

      <section className="section faq" aria-labelledby="lp-faq">
        <h2 id="lp-faq">{L.faq}</h2>
        {c.faq.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>

      <nav className="lp__others" aria-label={L.others}>
        <h2>{L.others}</h2>
        <ul>
          {others.map((s) => (
            <li key={s.slug[locale]}>
              <Link href={href(locale, servicePath(locale, s))}>{s.copy[locale].title}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="contact-card" style={{ marginTop: 'var(--step)' }}>
        <h2>{L.cta}</h2>
        <p>{L.ctaText}</p>
        <div className="btn-row">
          <Link className="btn btn--primary" href={booking}>
            {d.bookCall} <Arrow />
          </Link>
          <Link className="btn" href={href(locale, '/contact')}>
            {L.contact}
          </Link>
        </div>
      </div>

      <JsonLd
        data={graph(
          breadcrumbSchema(crumbs),
          {
            '@type': 'Service',
            '@id': `${url}#service`,
            name: c.title,
            serviceType: c.title,
            description: c.answer,
            url,
            provider: { '@id': personId },
            areaServed: [
              { '@type': 'Country', name: 'Mexico' },
              { '@type': 'Country', name: 'United States' },
              { '@type': 'Country', name: 'United Kingdom' },
              { '@type': 'Country', name: 'Canada' },
              { '@type': 'Country', name: 'Spain' },
              { '@type': 'Place', name: tr('Latinoamérica', 'Latin America', 'Amérique latine') },
            ],
            availableLanguage: ['es', 'en', 'fr', 'ar'],
            keywords: c.keywords.join(', '),
            ...(sub ? { isRelatedTo: { '@id': `${absolute(href(locale, servicePath(locale, service)))}#service` } } : {}),
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: eng.title,
              itemListElement: eng.items.map((m) => ({ '@type': 'Offer', name: m.name, description: m.text, itemOffered: { '@id': `${url}#service` } })),
            },
          },
          {
            '@type': 'WebPage',
            '@id': url,
            url,
            name: c.metaTitle,
            description: c.metaDescription,
            inLanguage: langTag[locale],
            about: { '@id': `${url}#service` },
            author: { '@id': personId },
            speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.answer-lead'] },
          },
          {
            '@type': 'FAQPage',
            mainEntity: c.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
          },
        )}
      />
    </div>
  )
}
