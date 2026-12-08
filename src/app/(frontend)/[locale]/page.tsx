import Link from 'next/link'
import { notFound } from 'next/navigation'

import { LeadMagnetForm, NewsletterForm } from '@/components/Forms'
import { Img, PostCard, SectionHead } from '@/components/ui'
import type { Category, LeadMagnet, Testimonial } from '@/payload-types'
import { getGlobal, getPayloadClient, getPosts, mediaOf } from '@/lib/data'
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

async function getTestimonials(locale: Locale) {
  const payload = await getPayloadClient()
  return (await payload.find({ collection: 'testimonials', locale, where: { featured: { equals: true } }, limit: 3, depth: 1 }))
    .docs as Testimonial[]
}

export default async function Home({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const d = t(locale)
  const [home, posts, testimonials] = await Promise.all([
    getGlobal('home-page', locale),
    getPosts(locale, { limit: 6 }),
    getTestimonials(locale),
  ])
  const magnet = home.leadMagnet && typeof home.leadMagnet === 'object' ? (home.leadMagnet as LeadMagnet) : null

  return (
    <>
      <section className="hero">
        <div className="wrap hero__grid">
          <div>
            {home.eyebrow ? <p className="eyebrow">{home.eyebrow}</p> : null}
            <h1>{home.heroTitle}</h1>
            {home.heroText ? <p className="lead">{home.heroText}</p> : null}
            <div className="btn-row" style={{ marginTop: 28 }}>
              {home.primaryCta?.label && home.primaryCta.href ? (
                <Link className="btn btn--primary" href={href(locale, home.primaryCta.href)}>
                  {home.primaryCta.label}
                </Link>
              ) : null}
              {home.secondaryCta?.label && home.secondaryCta.href ? (
                <Link className="btn" href={href(locale, home.secondaryCta.href)}>
                  {home.secondaryCta.label}
                </Link>
              ) : null}
            </div>
          </div>
          {mediaOf(home.heroImage) ? (
            <div className="hero__media">
              <Img media={home.heroImage} size="card" priority sizes="(max-width: 860px) 90vw, 460px" />
            </div>
          ) : (
            <div className="hero__media--empty" aria-hidden="true">
              <span>YK</span>
            </div>
          )}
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

      {home.pillars?.length ? (
        <section className="section">
          <div className="wrap">
            <SectionHead title={d.categories} />
            <div className="pillars">
              {home.pillars.map((p, i) => {
                const cat = typeof p.category === 'object' ? (p.category as Category) : null
                const content = (
                  <>
                    <span className="pillar__num">{String(i + 1).padStart(2, '0')}</span>
                    <h3>{p.title}</h3>
                    {p.text ? <p>{p.text}</p> : null}
                  </>
                )
                return cat ? (
                  <Link key={p.id} className="pillar" href={href(locale, `/blog/category/${cat.slug}`)}>
                    {content}
                  </Link>
                ) : (
                  <div key={p.id} className="pillar">
                    {content}
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="wrap">
          <SectionHead title={d.latestArticles} />
          {posts.docs.length ? (
            <div className="grid">
              {posts.docs.map((p, i) => (
                <PostCard key={p.id} post={p} locale={locale} d={d} priority={i === 0} />
              ))}
            </div>
          ) : (
            <p className="empty">{d.noPosts}</p>
          )}
          <p style={{ marginTop: 40 }}>
            <Link className="btn" href={href(locale, '/blog')}>
              {d.allArticles}
            </Link>
          </p>
        </div>
      </section>

      {testimonials.length ? (
        <section className="section">
          <div className="wrap">
            <div className="grid">
              {testimonials.map((tm) => (
                <figure key={tm.id} style={{ margin: 0 }}>
                  <blockquote className="lead" style={{ margin: '0 0 16px' }}>
                    “{tm.quote}”
                  </blockquote>
                  <figcaption className="meta">
                    <strong>{tm.name}</strong>
                    {tm.role ? `, ${tm.role}` : ''}
                    {tm.company ? ` · ${tm.company}` : ''}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="wrap">
          <div className="callout">
            <div>
              <p className="eyebrow">{magnet ? d.downloadFree : 'Newsletter'}</p>
              <h2>{magnet ? magnet.title : d.newsletterTitle}</h2>
              <p className="muted">{magnet ? magnet.description : d.newsletterText}</p>
            </div>
            {magnet ? (
              <LeadMagnetForm locale={locale} d={d} slug={magnet.slug ?? ''} />
            ) : (
              <NewsletterForm locale={locale} d={d} source="home" />
            )}
          </div>
        </div>
      </section>
    </>
  )
}
