import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Img, JsonLd, PostCard } from '@/components/ui'
import type { Category, Service } from '@/payload-types'
import { getGlobal, getPayloadClient, getPosts, getSettings, mediaOf } from '@/lib/data'
import { href, isLocale, t, type Locale } from '@/lib/i18n'
import { buildMetadata } from '@/lib/seo'
import { HOME } from '@/lib/home-content'
import { ENGAGEMENT, SERVICE_PAGES, servicePath } from '@/lib/service-pages'

export const revalidate = 3600

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const home = await getGlobal('home-page', locale)
  return buildMetadata({
    locale,
    path: '/',
    title: home.heroTitle,
    description: home.heroText,
    meta: home.meta,
    image: home.heroImage,
    type: 'profile',
  })
}

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

/** Small line icons for the specialty cards (one per tone). */
const TOPIC_ICONS = [
  'M3 3v18h18M7 15l4-4 3 3 5-6', // growth
  'M6 7h12l-1 13H7zM9 7a3 3 0 0 1 6 0', // store
  'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3', // search
  'M12 3l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15.4 7.2 17.9l.9-5.4L4.2 8.7l5.4-.8z', // spark
]
const SVC_ICONS = ['M4 6h16M4 12h10M4 18h7', 'M12 2l9 5v10l-9 5-9-5V7z', 'M4 19h16M7 15V9M12 15V5M17 15v-3', 'M8 12l3 3 5-6M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z']
const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
)

const SOCIAL: Record<string, string> = {
  linkedin: 'M4 9h4v11H4zM6 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 9h3.8v1.6c.6-1 1.9-1.9 3.8-1.9 4 0 4.4 2.6 4.4 6V20h-4v-4.7c0-1.6 0-3.3-2-3.3s-2.3 1.5-2.3 3.2V20H10z',
  x: 'M4 4l16 16M20 4L4 20',
  twitter: 'M4 4l16 16M20 4L4 20',
  instagram: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM17.5 6.5h.01',
  youtube: 'M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zM10 9v6l5-3z',
  github: 'M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.8 2.8 5.8 3.1 5.8 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21',
  facebook: 'M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3z',
}

const copy: Record<Locale, Record<string, string>> = {
  es: {
    hello: 'Hola, soy',
    roleA: 'Consultor de',
    and: 'y',
    bubbles: 'Producto|E-commerce|SEO / GEO|IA',
    expNum: '12+',
    expLabel: 'años de experiencia',
    brandsLabel: 'He trabajado con',
    topicsKicker: 'Especialidades',
    topicsTitle: 'Áreas en las que te ayudo',
    topicsText: 'Estrategia y ejecución conectadas: producto, tienda en línea, posicionamiento e inteligencia artificial.',
    aboutKicker: 'Sobre mí',
    aboutCta: 'Conóceme',
    svcKicker: 'Servicios',
    svcTitle: 'Lo que hago por mis clientes',
    svcMore: 'Ver servicio',
    svcAll: 'Ver todos los servicios',
    blogKicker: 'Blog',
    blogTitle: 'Últimos artículos',
    blogAll: 'Ver todos los artículos',
    ctaKicker: 'Hablemos',
    ctaTitle: '¿Tienes un proyecto en mente?',
    ctaText: 'Cuéntame tu reto y te propongo un plan claro para tu producto, tu tienda o tu posicionamiento.',
    contact: 'Escríbeme',
    readMore: 'Explorar',
  },
  en: {
    hello: "Hello, I'm",
    roleA: 'Consultant in',
    and: 'and',
    bubbles: 'Product|E-commerce|SEO / GEO|AI',
    expNum: '12+',
    expLabel: 'years of experience',
    brandsLabel: "I've worked with",
    topicsKicker: 'Specialties',
    topicsTitle: 'Where I can help you',
    topicsText: 'Strategy and execution that connect: product, online store, search visibility and artificial intelligence.',
    aboutKicker: 'About me',
    aboutCta: 'Get to know me',
    svcKicker: 'Services',
    svcTitle: 'What I do for my clients',
    svcMore: 'See service',
    svcAll: 'See all services',
    blogKicker: 'Blog',
    blogTitle: 'Latest articles',
    blogAll: 'See all articles',
    ctaKicker: "Let's talk",
    ctaTitle: 'Have a project in mind?',
    ctaText: 'Tell me about your challenge and I will propose a clear plan for your product, store or search visibility.',
    contact: 'Get in touch',
    readMore: 'Explore',
  },
}

/** The "brands I've worked with" strip: each brand links to its own site; brands without a logo file show as a wordmark. Heights balance visual weight. */
type Logo = { src: string; alt: string; w: number; h: number; url?: string; solid?: boolean; multiply?: boolean }
const logo = (src: string, alt: string, ratio: number, h: number, extra: Partial<Logo> = {}): Logo => ({ src, alt, w: Math.round(ratio * h), h, ...extra })
const BRAND_LOGOS: Record<string, Logo[]> = {
  'Sephora México': [logo('/logos/sephora.svg', 'Sephora', 1000 / 129.6, 17, { url: 'https://www.sephora.com.mx' })],
  Zara: [logo('/logos/zara.svg', 'Zara', 1000 / 420.6, 22, { url: 'https://www.zara.com', solid: true })],
  'Danone · Oikos': [
    logo('/logos/danone.png', 'Danone', 177 / 180, 52, { url: 'https://www.danone.com', multiply: true }),
    logo('/logos/oikos.svg', 'Oikos', 180 / 74, 30, { url: 'https://www.oikos.com', solid: true }),
  ],
  'Happy Family Organics': [logo('/logos/happy-family.svg', 'Happy Family Organics', 270.49 / 98.73, 36, { url: 'https://www.happyfamilyorganics.com' })],
  "O'Reilly Auto Parts": [logo('/logos/oreilly.svg', "O'Reilly Auto Parts", 289 / 62, 30, { url: 'https://www.oreillyauto.com' })],
  'Balfour & Co.': [logo('/logos/balfour.png', 'Balfour & Co.', 185 / 40, 26, { url: 'https://www.balfour.com', solid: true })],
  'RIU Hotels & Resorts': [logo('/logos/riu.svg', 'RIU Hotels & Resorts', 117 / 49, 24, { url: 'https://www.riu.com' })],
  Avira: [logo('/logos/avira.svg', 'Avira', 141 / 45.667, 28, { url: 'https://www.avira.com' })],
}
/** Wordmarks for brands without a logo file yet. */
const BRAND_URLS: Record<string, string> = {
  Mango: 'https://shop.mango.com',
  GradImages: 'https://www.gradimages.com',
  "Molly's Custom Silver": 'https://www.mollyscustomsilver.com',
}

export default async function Home({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const d = t(locale)
  const c = copy[locale]
  const h = HOME[locale]
  const modes = ENGAGEMENT[locale]
  const payload = await getPayloadClient()
  const [home, about, posts, settings, svcRes] = await Promise.all([
    getGlobal('home-page', locale),
    getGlobal('about-page', locale),
    getPosts(locale, { limit: 3 }),
    getSettings(locale),
    payload.find({ collection: 'services', locale, where: { _status: { equals: 'published' } }, sort: 'order', limit: 4, depth: 0 }),
  ])
  const services = svcRes.docs as Service[]
  const booking = settings.bookingUrl || href(locale, '/contact')
  const primary = home.secondaryCta?.label && home.secondaryCta.href ? home.secondaryCta : null
  const secondary = home.primaryCta?.label && home.primaryCta.href ? home.primaryCta : null
  const name = settings.personName || 'Youssef El Karmi'
  const portrait = mediaOf(home.heroImage) ? home.heroImage : mediaOf(settings.photo) ? settings.photo : null
  const aboutImg = mediaOf(settings.photo) ? settings.photo : mediaOf(home.heroImage) ? home.heroImage : null
  const bubbles = c.bubbles.split('|')
  const pillars = (home.pillars ?? []).slice(0, 4)
  const values = (about.values ?? []).slice(0, 4)

  return (
    <>
      <section className="intro bloom">
        <div className="wrap intro__grid">
          <div>
            <p className="intro__hello">{c.hello}</p>
            <h1>{name}</h1>
            <p className="intro__role">
              {c.roleA} <span className="c1">{bubbles[0]}</span>, <span className="c2">{bubbles[1]}</span>, <span className="c3">{bubbles[2]}</span> {c.and}{' '}
              <span className="c1">{bubbles[3]}</span>
            </p>
            {home.heroText ? <p className="lead">{home.heroText}</p> : null}
            <ul className="tags" aria-label={locale === 'es' ? 'Sectores' : 'Industries'}>
              {h.focus.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <div className="btn-row">
              {primary ? (
                <Link className="btn btn--primary" href={href(locale, primary.href!)}>
                  {primary.label} <Arrow />
                </Link>
              ) : null}
              {secondary ? (
                <Link className="btn" href={href(locale, secondary.href!)}>
                  {secondary.label}
                </Link>
              ) : null}
            </div>
            {settings.sameAs?.length ? (
              <ul className="socials" style={{ marginTop: 32 }}>
                {settings.sameAs.map((s) => {
                  const key = (s.network ?? '').toLowerCase().replace(/[^a-z]/g, '')
                  const path = SOCIAL[key]
                  return (
                    <li key={s.id}>
                      <a href={s.url} rel="me noopener" target="_blank" aria-label={s.network ?? s.url}>
                        {path ? (
                          <svg
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                            {...(key === 'linkedin' || key === 'facebook'
                              ? { fill: 'currentColor' }
                              : { fill: 'none', stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const })}
                          >
                            <path d={path} />
                          </svg>
                        ) : (
                          <span className="txt">{(s.network ?? '?').slice(0, 2)}</span>
                        )}
                      </a>
                    </li>
                  )
                })}
              </ul>
            ) : null}
          </div>
          <div className="portrait">
            <span className="portrait__blob" aria-hidden="true" />
            <div className="portrait__img">
              {portrait ? (
                <Img media={portrait} priority sizes="(max-width: 900px) 80vw, 440px" />
              ) : (
                <span className="portrait__mono" aria-hidden="true">
                  YK
                </span>
              )}
            </div>
            <p className="chip chip--exp">
              <strong>{c.expNum}</strong>
              <span>{c.expLabel}</span>
            </p>
            <p className="chip chip--brands">
              <span>{c.brandsLabel}</span>
              <strong>Sephora · Danone · O&apos;Reilly</strong>
            </p>
          </div>
        </div>
      </section>

      <div className="wrap" style={{ paddingBottom: 'clamp(40px, 6vw, 72px)' }}>
        <p className="kicker" style={{ textAlign: 'center' }}>
          {h.brandsTitle}
        </p>
        <div className="proof">
          {home.proof?.length
            ? home.proof.map((p) => (mediaOf(p.logo) ? <Img key={p.id} media={p.logo} sizes="140px" /> : <span key={p.id}>{p.label}</span>))
            : h.brands.map((b) =>
                BRAND_LOGOS[b] ? (
                  BRAND_LOGOS[b].map((l) => (
                    <a key={l.src} className="brand-link" href={l.url} target="_blank" rel="noopener" aria-label={l.alt}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        className={`brand-logo${l.solid ? ' brand-logo--solid' : ''}${l.multiply ? ' brand-logo--flat' : ''}`}
                        src={l.src}
                        alt={l.alt}
                        width={l.w}
                        height={l.h}
                        style={{ height: l.h }}
                        loading="lazy"
                        decoding="async"
                      />
                    </a>
                  ))
                ) : BRAND_URLS[b] ? (
                  <a key={b} className="brand-link brand-word" href={BRAND_URLS[b]} target="_blank" rel="noopener">
                    {b}
                  </a>
                ) : (
                  <span key={b} className="brand-word">
                    {b}
                  </span>
                ),
              )}
        </div>
        <ul className="lp__modes" style={{ marginTop: 'clamp(32px, 5vw, 56px)' }}>
          {h.stats.map((st) => (
            <li key={st.label}>
              <strong style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', lineHeight: 1.1, color: 'var(--accent)' }}>{st.num}</strong>
              <span>{st.label}</span>
            </li>
          ))}
        </ul>
      </div>

      {pillars.length ? (
        <section className="section section--soft" id="specialties">
          <div className="wrap">
            <header className="sec-head">
              <p className="kicker">{c.topicsKicker}</p>
              <h2>{c.topicsTitle}</h2>
              <p className="lead">{c.topicsText}</p>
            </header>
            <div className="topics reveal">
              {pillars.map((p, i) => {
                const cat = typeof p.category === 'object' && p.category ? (p.category as Category) : null
                const inner = (
                  <>
                    <span className="icon-circle">
                      <Icon d={TOPIC_ICONS[i % 4]} />
                    </span>
                    <h3>{p.title}</h3>
                    {p.text ? <p>{p.text}</p> : null}
                    {cat ? (
                      <span className="more">
                        {c.readMore} <Arrow />
                      </span>
                    ) : null}
                  </>
                )
                return cat ? (
                  <Link key={p.id} href={href(locale, `/blog/category/${cat.slug}`)} className={`topic tone-${(i % 4) + 1}`}>
                    {inner}
                  </Link>
                ) : (
                  <div key={p.id} className={`topic tone-${(i % 4) + 1}`}>
                    {inner}
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="wrap about-teaser">
          <div className="about-teaser__media">
            <div className="about-teaser__frame">
              {aboutImg ? (
                <Img media={aboutImg} sizes="(max-width: 860px) 90vw, 480px" />
              ) : (
                <span className="portrait__mono" aria-hidden="true">
                  YK
                </span>
              )}
            </div>
          </div>
          <div className="reveal">
            <p className="kicker">{c.aboutKicker}</p>
            <h2>{about.title}</h2>
            {about.intro ? <p className="lead">{about.intro}</p> : null}
            {values.length ? (
              <ul className="values">
                {values.map((v) => (
                  <li key={v.id}>{v.title}</li>
                ))}
              </ul>
            ) : null}
            <div className="btn-row">
              <Link className="btn btn--primary" href={href(locale, '/about')}>
                {c.aboutCta} <Arrow />
              </Link>
              <Link className="btn" href={href(locale, '/experience')}>
                {d.experienceTitle}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="wrap">
          <header className="sec-head">
            <p className="kicker">{h.toolbox.kicker}</p>
            <h2>{h.toolbox.title}</h2>
            <p className="lead">{h.toolbox.text}</p>
          </header>
          <div className="pillars reveal" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))' }}>
            {h.toolbox.groups.map((g, i) => (
              <div key={g.title} className="pillar">
                <span className="pillar__num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{g.title}</h3>
                <ul className="tags" style={{ marginTop: 12 }}>
                  {g.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {services.length ? (
        <section className="section">
          <div className="wrap">
            <header className="sec-head">
              <p className="kicker">{c.svcKicker}</p>
              <h2>{c.svcTitle}</h2>
            </header>
            <div className="svc-grid reveal">
              {services.map((s, i) => (
                <Link key={s.id} href={SERVICE_PAGES.find((p) => p.cmsSlug === s.slug) ? href(locale, servicePath(locale, SERVICE_PAGES.find((p) => p.cmsSlug === s.slug)!)) : `${href(locale, '/services')}#${s.slug}`} className={`topic tone-${(i % 4) + 1}`}>
                  <span className="icon-circle">
                    <Icon d={SVC_ICONS[i % 4]} />
                  </span>
                  <h3>{s.title}</h3>
                  {s.summary ? <p>{s.summary}</p> : null}
                  <span className="more">
                    {c.svcMore} <Arrow />
                  </span>
                </Link>
              ))}
            </div>
            <p style={{ textAlign: 'center', margin: '44px 0 0' }}>
              <Link className="btn" href={href(locale, '/services')}>
                {c.svcAll} <Arrow />
              </Link>
            </p>
          </div>
        </section>
      ) : null}

      <section className="section section--soft">
        <div className="wrap">
          <header className="sec-head">
            <p className="kicker">{h.work.kicker}</p>
            <h2>{h.work.title}</h2>
            <p className="lead">{h.work.text}</p>
          </header>
          <div className="topics reveal" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))' }}>
            {h.work.cards.map((w, i) => (
              <Link key={w.title} href={href(locale, '/experience')} className={`topic tone-${(i % 4) + 1}`}>
                <p className="kicker" style={{ margin: 0 }}>
                  {w.meta}
                </p>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </Link>
            ))}
          </div>
          <p style={{ textAlign: 'center', margin: '44px 0 0' }}>
            <Link className="btn" href={href(locale, '/experience')}>
              {h.work.cta} <Arrow />
            </Link>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <header className="sec-head">
            <p className="kicker">{h.process.kicker}</p>
            <h2>{h.process.title}</h2>
            <p className="lead">{h.process.text}</p>
          </header>
          <ol className="lp__steps reveal" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))' }}>
            {h.process.steps.map((st, i) => (
              <li key={st.title}>
                <span className="lp__num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--soft">
        <div className="wrap">
          <header className="sec-head">
            <p className="kicker">{h.models.kicker}</p>
            <h2>{h.models.title}</h2>
            <p className="lead">{h.models.text}</p>
          </header>
          <ul className="lp__modes reveal">
            {modes.items.map((m) => (
              <li key={m.name}>
                <strong>{m.name}</strong>
                <span>{m.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="lp__proof reveal">
            <p className="kicker" style={{ color: '#8b85ff' }}>
              {h.site.kicker}
            </p>
            <h2>{h.site.title}</h2>
            <p style={{ color: 'color-mix(in srgb, #fafaf9 80%, transparent)', maxWidth: 680 }}>{h.site.text}</p>
            <ul>
              {h.site.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
            <p className="meta">
              <Link href={href(locale, '/contact')}>
                {h.site.cta} <Arrow />
              </Link>
            </p>
          </div>
        </div>
      </section>

      {posts.docs.length ? (
        <section className="section section--soft">
          <div className="wrap">
            <header className="sec-head">
              <p className="kicker">{c.blogKicker}</p>
              <h2>{c.blogTitle}</h2>
            </header>
            <div className="grid reveal">
              {posts.docs.map((p) => (
                <PostCard key={p.id} post={p} locale={locale} d={d} />
              ))}
            </div>
            <p style={{ textAlign: 'center', margin: '44px 0 0' }}>
              <Link className="btn" href={href(locale, '/blog')}>
                {c.blogAll} <Arrow />
              </Link>
            </p>
          </div>
        </section>
      ) : null}

      <section className="section faq" aria-labelledby="home-faq">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <header className="sec-head">
            <p className="kicker">{h.faq.kicker}</p>
            <h2 id="home-faq">{h.faq.title}</h2>
            <p className="lead">{h.faq.text}</p>
          </header>
          {h.faq.items.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: h.faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        }}
      />

      <section className="section section--last">
        <div className="wrap">
          <div className="contact-card">
            <p className="kicker">{c.ctaKicker}</p>
            <h2>{c.ctaTitle}</h2>
            <p>{c.ctaText}</p>
            <div className="btn-row">
              <Link className="btn btn--primary" href={booking}>
                {d.bookCall} <Arrow />
              </Link>
              <Link className="btn" href={href(locale, '/contact')}>
                {c.contact}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
