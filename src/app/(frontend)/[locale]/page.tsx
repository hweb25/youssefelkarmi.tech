import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import '../home.css'

import { AIWorkflow } from '@/components/AIWorkflow'
import { Img, JsonLd } from '@/components/ui'
import type { Service } from '@/payload-types'
import { getGlobal, getPayloadClient, getPosts, getSettings, isCorePost, mediaOf } from '@/lib/data'
import { href, isLocale, t, type Locale } from '@/lib/i18n'
import { buildMetadata } from '@/lib/seo'
import { HOME } from '@/lib/home-content'
import { SITES } from '@/lib/portfolio'
import { SERVICE_PAGES, servicePath } from '@/lib/service-pages'

export const revalidate = 3600

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const home = await getGlobal('home-page', locale)
  return buildMetadata({
    locale,
    path: '/',
    // The hero heading is too long for a search result (Google cuts at about 60 characters).
    title: { es: 'Youssef El Karmi: Product Owner, SEO y e-commerce en CDMX', en: 'Youssef El Karmi: Product Owner, SEO and e-commerce', fr: 'Youssef El Karmi : Product Owner, SEO et e-commerce' }[locale],
    description:
      {
        es: 'Product Owner y consultor SEO en Ciudad de México. 12+ años con tiendas en línea, CRM y SEO: +20% de ingresos al año en 5 marcas y +15% de conversión.',
        en: 'Product Owner and SEO consultant in Mexico City. 12+ years with online stores, CRM and SEO: +20% yearly revenue across 5 brands and +15% conversion.',
        fr: 'Product Owner et consultant SEO à Mexico. Plus de 12 ans en e-commerce, CRM et SEO : +20 % de chiffre d’affaires par an sur 5 marques et +15 % de conversion.',
      }[locale] || home.heroText,
    meta: home.meta,
    image: home.heroImage,
    type: 'profile',
  })
}

/** Headline outcome of each project in HOME.work.cards, same order. The figures are the ones in the card texts (owner's CV). */
const OUTCOMES: Record<Locale, string[]> = {
  es: ['Un programa de lealtad conectado en 5 canales', 'Páginas 35 % más rápidas', 'Catálogo con 99.5 % de precisión de datos', '+20 % de ingresos al año en 5 marcas', '+40 % de tráfico orgánico', '15 sitios con un mismo plan de SEO y conversión'],
  en: ['One loyalty programme connected across 5 channels', 'Pages 35% faster', 'A catalogue with 99.5% data accuracy', '+20% yearly revenue across 5 brands', '+40% organic traffic', '15 sites under one SEO and conversion plan'],
  fr: ['Un programme de fidélité relié sur 5 canaux', 'Des pages 35 % plus rapides', 'Un catalogue avec 99,5 % de données exactes', '+20 % de chiffre d’affaires par an sur 5 marques', '+40 % de trafic organique', '15 sites avec un même plan SEO et conversion'],
}
/** Strongest result first. */
const ORDER = [3, 4, 1, 2, 0, 5]

const copy: Record<Locale, Record<string, string>> = {
  es: {
    title: 'Construyo y hago crecer tiendas en línea',
    role: 'Youssef El Karmi, Product Owner y consultor SEO en Ciudad de México',
    portfolio: 'Ver mi trabajo',
    results: 'Lo que cambió en cada proyecto',
    sites: 'Tiendas que puedes visitar hoy',
    sitesText: 'Las construí, renové su marca y las posicioné en Google, en inglés, español y francés.',
    sitesAll: 'Ver el portafolio completo',
    svc: 'En qué te puedo ayudar',
    svcAll: 'Ver todos los servicios',
    aboutCta: 'Conocer mi historia',
    blog: 'Lo último que escribí',
    blogAll: 'Ver todos los artículos',
    end: 'Cuéntame qué quieres mejorar',
    endText: 'Te respondo con un plan claro para tu producto, tu tienda o tu posicionamiento.',
    contact: 'Escríbeme',
  },
  en: {
    title: 'I build online stores and make them grow',
    role: 'Youssef El Karmi, Product Owner and SEO consultant in Mexico City',
    portfolio: 'See my work',
    results: 'What changed in each project',
    sites: 'Stores you can visit today',
    sitesText: 'I built them, renewed their brand and ranked them on Google, in English, Spanish and French.',
    sitesAll: 'See the full portfolio',
    svc: 'How I can help you',
    svcAll: 'See all services',
    aboutCta: 'Read my story',
    blog: 'What I wrote lately',
    blogAll: 'See all articles',
    end: 'Tell me what you want to improve',
    endText: 'I will reply with a clear plan for your product, your store or your search visibility.',
    contact: 'Write to me',
  },
  fr: {
    title: 'Je crée des boutiques en ligne et je les fais grandir',
    role: 'Youssef El Karmi, Product Owner et consultant SEO à Mexico',
    portfolio: 'Voir mon travail',
    results: 'Ce qui a changé dans chaque projet',
    sites: 'Des boutiques à visiter dès aujourd’hui',
    sitesText: 'Je les ai construites, j’ai rénové leur marque et je les ai positionnées sur Google, en anglais, espagnol et français.',
    sitesAll: 'Voir tout le portfolio',
    svc: 'Comment je peux vous aider',
    svcAll: 'Voir tous les services',
    aboutCta: 'Lire mon histoire',
    blog: 'Mes derniers articles',
    blogAll: 'Voir tous les articles',
    end: 'Dites-moi ce que vous voulez améliorer',
    endText: 'Je vous réponds avec un plan clair pour votre produit, votre boutique ou votre visibilité.',
    contact: 'Écrivez-moi',
  },
}

export default async function Home({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const d = t(locale)
  const c = copy[locale]
  const h = HOME[locale]
  const payload = await getPayloadClient()
  const [home, about, posts, settings, svcRes] = await Promise.all([
    getGlobal('home-page', locale),
    getGlobal('about-page', locale),
    // Latest tech / remote-work posts (no travel, city or meetup posts).
    getPosts(locale, { limit: 24 }).then((r) => r.docs.filter(isCorePost).slice(0, 4)),
    getSettings(locale),
    payload.find({ collection: 'services', locale, where: { _status: { equals: 'published' } }, sort: 'order', limit: 4, depth: 0 }),
  ])
  const services = svcRes.docs as Service[]
  const primary = home.secondaryCta?.label && home.secondaryCta.href ? home.secondaryCta : null
  const portrait = mediaOf(home.heroImage) ? home.heroImage : mediaOf(settings.photo) ? settings.photo : null
  const serviceHref = (s: Service) => {
    const page = SERVICE_PAGES.find((p) => p.cmsSlug === s.slug)
    return page ? href(locale, servicePath(locale, page)) : `${href(locale, '/services')}#${s.slug}`
  }
  const [firstPost, ...morePosts] = posts

  const shot = (key: string) => {
    const s = SITES.find((x) => x.key === key)!
    return (
      <Link className="hm-shot" href={`${href(locale, '/portfolio')}#${s.key}`}>
        <span className="hm-shot__img">
          <Image src={`/portfolio/${s.key}.jpg`} alt="" width={1440} height={810} sizes="(max-width: 860px) 92vw, 660px" />
        </span>
        <span className="hm-shot__cap">
          <strong>{s.name}</strong>
          <span>{s.market[locale].split(' · ').pop()}</span>
        </span>
      </Link>
    )
  }

  return (
    <>
      <section className="hm-hero">
        <div className="hm-hero__text">
          <h1>{c.title}</h1>
          <div className="hm-hero__intro">
            <p>
              <strong>{c.role}</strong>
              {home.heroText}
            </p>
          </div>
          <div className="btn-row">
            {primary ? (
              <Link className="btn btn--primary" href={href(locale, primary.href!)}>
                {primary.label}
              </Link>
            ) : null}
            <Link className="btn" href={href(locale, '/portfolio')}>
              {c.portfolio}
            </Link>
          </div>
        </div>
        <div className="hm-hero__photo">{portrait ? <Img media={portrait} priority sizes="(max-width: 860px) 100vw, 50vw" /> : null}</div>
      </section>

      <section className="hm hm-results">
        <div className="wrap">
          <h2>{c.results}</h2>
          <ul className="hm-results__list">
            {ORDER.map((i) => {
              const w = h.work.cards[i]
              const [role, years] = w.meta.split(' · ')
              return (
                <li key={w.title}>
                  <p className="hm-results__what">{OUTCOMES[locale][i]}</p>
                  <div>
                    <h3>{w.title.replace(' · ', ', ')}</h3>
                    <p>
                      {role}. {w.text}
                    </p>
                  </div>
                  <time>{years}</time>
                </li>
              )
            })}
          </ul>
          <Link className="hm__more" href={href(locale, '/experience')}>
            {h.work.cta}
          </Link>
        </div>
      </section>

      <section className="hm hm-work">
        <div className="wrap hm-work__cols">
          <div className="hm-work__col">
            <div className="hm-work__intro">
              <h2>{c.sites}</h2>
              <p>{c.sitesText}</p>
              <Link className="hm__more" href={href(locale, '/portfolio')}>
                {c.sitesAll}
              </Link>
            </div>
            {shot('artcarved')}
            {shot('x2b')}
          </div>
          <div className="hm-work__col">
            {shot('balfour')}
            {shot('wegut')}
          </div>
        </div>
      </section>

      {services.length ? (
        <section className="hm hm-svc">
          <div className="wrap">
            <div>
              <h2>{c.svc}</h2>
              <Link className="hm__more" href={href(locale, '/services')}>
                {c.svcAll}
              </Link>
            </div>
            <ul className="hm-svc__list">
              {services.map((s) => (
                <li key={s.id}>
                  <Link href={serviceHref(s)}>
                    <h3>{s.title}</h3>
                    {s.summary ? <p>{s.summary}</p> : null}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <AIWorkflow locale={locale} />

      <section className="hm hm-about">
        <div className="wrap">
          <h2>{about.title}</h2>
          {about.intro ? <p className="hm-about__text">{about.intro}</p> : null}
          <p className="hm-about__links">
            <Link className="hm__more" href={href(locale, '/about')}>
              {c.aboutCta}
            </Link>
            {(settings.sameAs ?? []).map((s) => (
              <a key={s.id} className="hm__more" href={s.url} rel="me noopener" target="_blank">
                {s.network ?? s.url}
              </a>
            ))}
          </p>
          <dl className="hm-tools">
            {h.toolbox.groups.map((g) => (
              <div key={g.title}>
                <dt>{g.title}</dt>
                <dd>{g.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {firstPost ? (
        <section className="hm hm-blog">
          <div className="wrap">
            <div className="hm-blog__head">
              <h2>{c.blog}</h2>
              <Link className="hm__more" href={href(locale, '/blog')}>
                {c.blogAll}
              </Link>
            </div>
            <div className="hm-blog__grid">
              <Link className="hm-post" href={href(locale, `/blog/${firstPost.slug}`)}>
                {firstPost.heroImage ? (
                  <span className="hm-post__img">
                    <Img alt="" media={firstPost.heroImage} sizes="(max-width: 860px) 92vw, 640px" />
                  </span>
                ) : null}
                <h3>{firstPost.title}</h3>
                {firstPost.excerpt ? <p>{firstPost.excerpt}</p> : null}
              </Link>
              <div className="hm-blog__side">
                {morePosts.map((p) => (
                  <Link key={p.id} className="hm-post" href={href(locale, `/blog/${p.slug}`)}>
                    <span className="hm-post__img">{p.heroImage ? <Img alt="" media={p.heroImage} size="card" sizes="220px" /> : null}</span>
                    <h3>{p.title}</h3>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className="hm hm-faq" aria-labelledby="home-faq">
        <div className="wrap">
          <h2 id="home-faq">{h.faq.title}</h2>
          <div>
            {h.faq.items.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: h.faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        }}
      />

      <section className="hm hm-end">
        <div className="wrap">
          <h2>{c.end}</h2>
          <p>{c.endText}</p>
          <div className="btn-row">
            <Link className="btn btn--primary" href={settings.bookingUrl || href(locale, '/contact')}>
              {settings.bookingUrl ? d.bookCall : c.contact}
            </Link>
            <Link className="btn" href={href(locale, '/services')}>
              {c.svcAll}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
