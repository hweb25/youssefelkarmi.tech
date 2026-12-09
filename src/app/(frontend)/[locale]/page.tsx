import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'

import { Img, PostCard } from '@/components/ui'
import { getGlobal, getPosts, getSettings, mediaOf } from '@/lib/data'
import { href, isLocale, t, type Locale } from '@/lib/i18n'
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

const icon = (d: string) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
)
const ICONS = {
  services: icon('M3 7h18v13H3zM8 7V4h8v3M3 12h18'),
  about: icon('M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0'),
  experience: icon('M4 20V10M10 20V4M16 20v-7M22 20H2'),
  blog: icon('M4 4h12l4 4v12H4zM8 10h8M8 14h8M8 18h5'),
  shop: icon('M6 7h12l-1 13H7zM9 7a3 3 0 0 1 6 0'),
}
const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

type Card = { key: keyof typeof ICONS; path: string; title: string; text: string; feature?: boolean }

const copy: Record<Locale, { badge: string; explore: string; exploreIntro: string; go: string; cards: Card[]; ctaTitle: string; ctaText: string; contact: string; latest: string; all: string }> = {
  es: {
    badge: 'Disponible para proyectos',
    explore: 'Explora el sitio',
    exploreIntro: 'Cada sección tiene su propia página. Elige por dónde empezar.',
    go: 'Ver más',
    cards: [
      { key: 'services', path: '/services', title: 'Servicios', text: 'Consultoría en producto, e-commerce, SEO/GEO e IA para hacer crecer tu negocio.', feature: true },
      { key: 'about', path: '/about', title: 'Sobre mí', text: 'Quién soy, cómo trabajo y en qué puedo ayudarte.' },
      { key: 'experience', path: '/experience', title: 'Experiencia', text: 'Trayectoria, casos de éxito y resultados medibles.' },
      { key: 'blog', path: '/blog', title: 'Blog', text: 'Guías prácticas de producto, e-commerce, SEO e IA.' },
      { key: 'shop', path: '/shop', title: 'Tienda', text: 'Cursos y recursos digitales para aplicar hoy.' },
    ],
    latest: 'Últimos artículos',
    all: 'Ver todos los artículos',
    ctaTitle: '¿Trabajamos juntos?',
    ctaText: 'Cuéntame tu reto y te propongo un plan claro para tu producto, tu tienda o tu posicionamiento.',
    contact: 'Escríbeme',
  },
  en: {
    badge: 'Available for projects',
    explore: 'Explore the site',
    exploreIntro: 'Every section has its own page. Pick where to start.',
    go: 'Learn more',
    cards: [
      { key: 'services', path: '/services', title: 'Services', text: 'Product, e-commerce, SEO/GEO and AI consulting to grow your business.', feature: true },
      { key: 'about', path: '/about', title: 'About me', text: 'Who I am, how I work and how I can help.' },
      { key: 'experience', path: '/experience', title: 'Experience', text: 'Career, case studies and measurable results.' },
      { key: 'blog', path: '/blog', title: 'Blog', text: 'Practical guides on product, e-commerce, SEO and AI.' },
      { key: 'shop', path: '/shop', title: 'Shop', text: 'Courses and digital resources you can apply today.' },
    ],
    latest: 'Latest articles',
    all: 'See all articles',
    ctaTitle: 'Shall we work together?',
    ctaText: 'Tell me about your challenge and I will propose a clear plan for your product, store or search visibility.',
    contact: 'Get in touch',
  },
}

function Section({ children, className = 'section' }: { children: ReactNode; className?: string }) {
  return (
    <section className={className}>
      <div className="wrap">{children}</div>
    </section>
  )
}

export default async function Home({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const d = t(locale)
  const c = copy[locale]
  const [home, posts, settings] = await Promise.all([getGlobal('home-page', locale), getPosts(locale, { limit: 3 }), getSettings(locale)])
  const booking = settings.bookingUrl || href(locale, '/contact')

  return (
    <>
      <section className="hero">
        <div className="wrap hero__grid">
          <div>
            <p className="hero__badge">
              <i aria-hidden="true" />
              {c.badge}
            </p>
            {home.eyebrow ? <p className="eyebrow">{home.eyebrow}</p> : null}
            <h1>{home.heroTitle}</h1>
            {home.heroText ? <p className="lead">{home.heroText}</p> : null}
            <div className="btn-row" style={{ marginTop: 36 }}>
              {home.secondaryCta?.label && home.secondaryCta.href ? (
                <Link className="btn btn--lime" href={href(locale, home.secondaryCta.href)}>
                  {home.secondaryCta.label} <Arrow />
                </Link>
              ) : null}
              {home.primaryCta?.label && home.primaryCta.href ? (
                <Link className="btn" href={href(locale, home.primaryCta.href)}>
                  {home.primaryCta.label}
                </Link>
              ) : null}
            </div>
          </div>
          <div className="hero__media">
            {mediaOf(home.heroImage) ? (
              <Img media={home.heroImage} size="card" priority sizes="(max-width: 900px) 90vw, 460px" />
            ) : (
              <div className="hero__media--empty" aria-hidden="true">
                <span>YK</span>
              </div>
            )}
          </div>
        </div>
        {home.proof?.length ? (
          <div className="wrap">
            <div className="proof">
              {home.proof.map((p) =>
                mediaOf(p.logo) ? <Img key={p.id} media={p.logo} sizes="120px" /> : <span key={p.id}>{p.label}</span>,
              )}
            </div>
          </div>
        ) : null}
      </section>

      <Section>
        <header className="section-head">
          <p className="eyebrow">{c.explore}</p>
          <h2>{c.exploreIntro}</h2>
        </header>
        <nav className="explore" aria-label={c.explore}>
          {c.cards.map((card) => (
            <Link key={card.key} href={href(locale, card.path)} className={`explore__card${card.feature ? ' explore__card--feature' : ''}`}>
              <span className="explore__icon">{ICONS[card.key]}</span>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              <span className="explore__go">
                {c.go} <Arrow />
              </span>
            </Link>
          ))}
        </nav>
      </Section>

      {posts.docs.length ? (
        <Section>
          <header className="section-head section-head--split">
            <div>
              <p className="eyebrow">Blog</p>
              <h2>{c.latest}</h2>
            </div>
            <Link className="btn" href={href(locale, '/blog')}>
              {c.all} <Arrow />
            </Link>
          </header>
          <div className="grid">
            {posts.docs.map((p, i) => (
              <PostCard key={p.id} post={p} locale={locale} d={d} priority={i === 0} />
            ))}
          </div>
        </Section>
      ) : null}

      <div className="wrap">
        <div className="cta-band">
          <div>
            <h2>{c.ctaTitle}</h2>
            <p>{c.ctaText}</p>
          </div>
          <div className="btn-row">
            <Link className="btn btn--lime" href={booking}>
              {d.bookCall} <Arrow />
            </Link>
            <Link className="btn" href={href(locale, '/contact')}>
              {c.contact}
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
