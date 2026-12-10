import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { CSSProperties } from 'react'

import { Img } from '@/components/ui'
import type { Category } from '@/payload-types'
import { getGlobal, getPosts, getSettings, mediaOf } from '@/lib/data'
import { formatDate, href, isLocale, t, type Locale } from '@/lib/i18n'
import { buildMetadata } from '@/lib/seo'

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
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" aria-hidden="true">
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
)

/** Display headlines must not break "e-commerce" at its hyphen. */
function keepHyphensTogether(text: string) {
  return text.split(/(\S*-\S*)/).map((part, i) => (part.includes('-') ? <span key={i} style={{ whiteSpace: 'nowrap' }}>{part}</span> : part))
}

type Step ={ path: string; title: string; text: string; wall: string }

const copy: Record<Locale, { explore: string; steps: Step[]; latest: string; all: string; ctaTitle: string; ctaText: string; contact: string }> = {
  es: {
    explore: 'Recorre el sitio',
    steps: [
      { path: '/services', title: 'Servicios', text: 'Consultoría en producto, e-commerce, SEO/GEO e IA para hacer crecer tu negocio.', wall: 'ochre' },
      { path: '/about', title: 'Sobre mí', text: 'Quién soy, cómo trabajo y en qué puedo ayudarte.', wall: 'violet' },
      { path: '/experience', title: 'Experiencia', text: 'Trayectoria, casos y resultados medibles.', wall: 'indigo' },
      { path: '/blog', title: 'Blog', text: 'Guías prácticas de producto, e-commerce, SEO e IA.', wall: 'rosa' },
      { path: '/shop', title: 'Tienda', text: 'Cursos y recursos digitales para aplicar hoy.', wall: 'stucco' },
    ],
    latest: 'Últimos artículos',
    all: 'Ver todos los artículos',
    ctaTitle: '¿Trabajamos juntos?',
    ctaText: 'Cuéntame tu reto y te propongo un plan claro para tu producto, tu tienda o tu posicionamiento.',
    contact: 'Escríbeme',
  },
  en: {
    explore: 'Walk through the site',
    steps: [
      { path: '/services', title: 'Services', text: 'Product, e-commerce, SEO/GEO and AI consulting to grow your business.', wall: 'ochre' },
      { path: '/about', title: 'About me', text: 'Who I am, how I work and how I can help.', wall: 'violet' },
      { path: '/experience', title: 'Experience', text: 'Career, case studies and measurable results.', wall: 'indigo' },
      { path: '/blog', title: 'Blog', text: 'Practical guides on product, e-commerce, SEO and AI.', wall: 'rosa' },
      { path: '/shop', title: 'Shop', text: 'Courses and digital resources you can apply today.', wall: 'stucco' },
    ],
    latest: 'Latest articles',
    all: 'See all articles',
    ctaTitle: 'Shall we work together?',
    ctaText: 'Tell me about your challenge and I will propose a clear plan for your product, store or search visibility.',
    contact: 'Get in touch',
  },
}

export default async function Home({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const d = t(locale)
  const c = copy[locale]
  const [home, posts, settings] = await Promise.all([getGlobal('home-page', locale), getPosts(locale, { limit: 3 }), getSettings(locale)])
  const booking = settings.bookingUrl || href(locale, '/contact')
  const primary = home.secondaryCta?.label && home.secondaryCta.href ? home.secondaryCta : null
  const secondary = home.primaryCta?.label && home.primaryCta.href ? home.primaryCta : null

  return (
    <>
      <section className="casa wall wall--rosa sunlit">
        <div className="wrap casa__grid">
          <h1>{keepHyphensTogether(home.heroTitle)}</h1>
          <div className="casa__niche">
            <div className="niche">
              {mediaOf(home.heroImage) ? (
                <Img media={home.heroImage} size="card" priority sizes="(max-width: 860px) 360px, 34vw" />
              ) : (
                <div className="niche__empty" aria-hidden="true">
                  <span>YK</span>
                </div>
              )}
            </div>
          </div>
          <div className="casa__low wall--ochre">
            {home.heroText ? <p className="lead">{home.heroText}</p> : null}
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
          </div>
        </div>
      </section>

      {home.proof?.length ? (
        <div className="wrap">
          <div className="proof">
            {home.proof.map((p) => (mediaOf(p.logo) ? <Img key={p.id} media={p.logo} sizes="120px" /> : <span key={p.id}>{p.label}</span>))}
          </div>
        </div>
      ) : null}

      <section className="section">
        <div className="wrap">
          <h2 className="section-head">{c.explore}</h2>
          <nav aria-label={c.explore}>
            <ul className="stair">
              {c.steps.map((s, i) => (
                <li key={s.path} style={{ '--i': i } as CSSProperties}>
                  <Link href={href(locale, s.path)} className={`step wall--${s.wall}${s.wall === 'stucco' ? ' step--stucco' : ''}`}>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    <Arrow />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {posts.docs.length ? (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <header className="section-head section-head--split">
              <h2>{c.latest}</h2>
              <Link className="btn" href={href(locale, '/blog')}>
                {c.all} <Arrow />
              </Link>
            </header>
            <ul className="ledger">
              {posts.docs.map((p) => {
                const cat = (p.categories ?? []).find((x): x is Category => typeof x === 'object')
                return (
                  <li key={p.id}>
                    <Link href={href(locale, `/blog/${p.slug}`)}>
                      <span className="meta">
                        {formatDate(p.publishedAt, locale)}
                        {cat ? (
                          <>
                            <br />
                            {cat.title}
                          </>
                        ) : null}
                      </span>
                      <h3>{p.title}</h3>
                      {p.excerpt ? <p>{p.excerpt}</p> : <span />}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="pool wall wall--indigo sunlit">
        <div className="wrap pool__inner">
          <div>
            <h2>{c.ctaTitle}</h2>
            <p>{c.ctaText}</p>
          </div>
          <div className="btn-row">
            <Link className="btn btn--primary" href={booking}>
              {d.bookCall} <Arrow />
            </Link>
            <Link className="btn" href={href(locale, '/contact')}>
              {c.contact}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
