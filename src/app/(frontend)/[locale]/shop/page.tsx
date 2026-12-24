import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ArtHead, Breadcrumbs, SectionHead } from '@/components/ui'
import { href, isLocale, t, type Locale } from '@/lib/i18n'
import { buildMetadata } from '@/lib/seo'
import { productName, SHOP } from '@/lib/shop'

import '../../shop.css'

export const revalidate = 3600
type Props = { params: Promise<{ locale: string }> }

const UI: Record<Locale, { all: string; ask: string; count: (n: number) => string; help: string; helpText: string; contact: string }> = {
  es: {
    all: 'Categorías',
    ask: 'Pedir precio',
    count: (n) => `${n} productos`,
    help: '¿Buscas otro modelo?',
    helpText: 'Escríbeme y te consigo el equipo que necesitas.',
    contact: 'Contactar',
  },
  en: {
    all: 'Categories',
    ask: 'Ask for a price',
    count: (n) => `${n} products`,
    help: 'Looking for another model?',
    helpText: 'Write to me and I’ll source the gear you need.',
    contact: 'Get in touch',
  },
  fr: {
    all: 'Catégories',
    ask: 'Demander le prix',
    count: (n) => `${n} produits`,
    help: 'Vous cherchez un autre modèle ?',
    helpText: 'Écrivez-moi et je vous trouve l’équipement qu’il vous faut.',
    contact: 'Me contacter',
  },
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const d = t(locale)
  return buildMetadata({ locale, path: '/shop', title: `${d.shopTitle} | Youssef El Karmi`, description: d.shopIntro })
}

/** Physical products: laptops, drones, Canon cameras and accessories. Prices on request through the contact form. */
export default async function Shop({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const d = t(locale)
  const u = UI[locale]
  const contact = href(locale, '/contact')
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

      <nav className="shop-cats" aria-label={u.all}>
        {SHOP.map((c) => (
          <a key={c.slug} href={`#${c.slug}`} className="shop-cats__item">
            <span className="shop-cats__thumb">
              <Image src={`/shop/${c.products[0].slug}.jpg`} alt="" width={96} height={72} />
            </span>
            <span>
              <strong>{c.title[locale]}</strong>
              <small>{u.count(c.products.length)}</small>
            </span>
          </a>
        ))}
      </nav>

      {SHOP.map((c) => (
        <section key={c.slug} id={c.slug} className="shop-sec">
          <header className="shop-sec__head">
            <h2>{c.title[locale]}</h2>
            <p>{c.text[locale]}</p>
          </header>
          <div className="shop-grid">
            {c.products.map((p) => {
              const name = productName(p, locale)
              return (
                <article key={p.slug} className="product">
                  <div className="product__media">
                    <Image src={`/shop/${p.slug}.jpg`} alt={name} width={800} height={600} sizes="(max-width: 700px) 100vw, 380px" />
                    <span className="product__tag">{c.title[locale]}</span>
                  </div>
                  <div className="product__body">
                    <h3>{name}</h3>
                    <ul>
                      {p.specs.map((sp) => (
                        <li key={sp.en}>{sp[locale]}</li>
                      ))}
                    </ul>
                    <Link className="btn btn--primary product__cta" href={`${contact}?product=${encodeURIComponent(name)}`}>
                      {u.ask} <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      ))}

      <div className="callout shop-help">
        <div>
          <h2>{u.help}</h2>
          <p>{u.helpText}</p>
        </div>
        <Link className="btn btn--primary" href={contact}>
          {u.contact} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  )
}
