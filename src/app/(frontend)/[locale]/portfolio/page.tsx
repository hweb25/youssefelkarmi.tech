import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Breadcrumbs, JsonLd } from '@/components/ui'
import { absolute, href, isLocale, t, type Locale } from '@/lib/i18n'
import { breadcrumbSchema, graph } from '@/lib/jsonld'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 86400
type Props = { params: Promise<{ locale: string }> }
type L = Record<Locale, string>

/**
 * Portfolio of sites the owner built, rebranded and optimised (owner's own list).
 * Business descriptions come from each site's public pages; Balfour results come from the owner's CV post.
 * Screenshots: public/portfolio/<key>.jpg, taken December 2026.
 */
const SITES: { key: string; name: string; url: string; market: L; about: L; work: L[]; results?: L[]; stack?: string; post?: string }[] = [
  {
    key: 'balfour',
    name: 'Balfour',
    url: 'https://www.balfour.com',
    market: { es: 'Estados Unidos · Educación y regalos', en: 'United States · Education and gifts', fr: 'États-Unis · Éducation et cadeaux' },
    about: {
      es: 'Marca estadounidense fundada en 1913: anillos de graduación, anuarios, chamarras letterman y productos para la graduación, todos personalizados.',
      en: 'American brand founded in 1913: class rings, yearbooks, letterman jackets and graduation products, all personalised.',
      fr: 'Marque américaine fondée en 1913 : bagues de promotion, annuaires, vestes letterman et produits de remise de diplômes, tous personnalisés.',
    },
    work: [
      { es: 'E-commerce Manager y Product Lead (2018–2023)', en: 'E-commerce Manager and Product Lead (2018–2023)', fr: 'E-commerce Manager et Product Lead (2018–2023)' },
      { es: 'Sitio web, rebranding y SEO', en: 'Website, rebranding and SEO', fr: 'Site web, refonte de marque et SEO' },
      { es: 'Cambio de plataforma con mapa de redirecciones URL por URL', en: 'Platform migration with a URL-by-URL redirect map', fr: 'Migration de plateforme avec un plan de redirections URL par URL' },
    ],
    results: [
      { es: '+20% de ingresos al año', en: '+20% revenue a year', fr: '+20 % de revenus par an' },
      { es: '+15% de conversión', en: '+15% conversion', fr: '+15 % de conversion' },
      { es: 'ROAS promedio de 3.2x', en: '3.2x average ROAS', fr: 'ROAS moyen de 3,2x' },
    ],
    stack: 'Magento / Adobe Commerce · NetSuite · Contentful · Liquid Pixels',
    post: 'experiencia-ecommerce-manager-balfour',
  },
  {
    key: 'artcarved',
    name: 'ArtCarved',
    url: 'https://www.artcarved.com',
    market: { es: 'Estados Unidos · Joyería', en: 'United States · Jewellery', fr: 'États-Unis · Bijouterie' },
    about: {
      es: 'Tienda en línea de joyería personalizada: anillos de graduación, anillos para mamá, anillos militares y de compromiso, y joyería con piedra de nacimiento.',
      en: 'Online store for personalised jewellery: class rings, mother’s rings, military and promise rings, and birthstone jewellery.',
      fr: 'Boutique en ligne de bijoux personnalisés : bagues de promotion, bagues de mère, bagues militaires et de promesse, bijoux à pierre de naissance.',
    },
    work: [{ es: 'Sitio web, rebranding y SEO', en: 'Website, rebranding and SEO', fr: 'Site web, refonte de marque et SEO' }],
  },
  {
    key: 'wegut',
    name: 'WeGut',
    url: 'https://wegut.mx',
    market: { es: 'México · Nutrición', en: 'Mexico · Nutrition', fr: 'Mexique · Nutrition' },
    about: {
      es: 'Proteína en polvo mexicana sin lactosa, con enzimas digestivas y probióticos: Whey, Vegana, ISO y Femme, con envío a todo México.',
      en: 'Mexican lactose-free protein powder with digestive enzymes and probiotics: Whey, Vegan, ISO and Femme, shipping across Mexico.',
      fr: 'Protéine en poudre mexicaine sans lactose, avec enzymes digestives et probiotiques : Whey, Vegan, ISO et Femme, livrée dans tout le Mexique.',
    },
    work: [{ es: 'Sitio web, rebranding y SEO', en: 'Website, rebranding and SEO', fr: 'Site web, refonte de marque et SEO' }],
  },
  {
    key: 'x2b',
    name: 'X2B Shoes',
    url: 'https://x2bshoes.com',
    market: { es: 'Sitio en francés · Moda y calzado', en: 'French-language site · Fashion and footwear', fr: 'Site francophone · Mode et chaussures' },
    about: {
      es: 'Tienda de calzado de moda a precio accesible, con colecciones de temporada, entrega exprés y programa de franquicias.',
      en: 'Fashion footwear store at affordable prices, with seasonal collections, express delivery and a franchise programme.',
      fr: 'Boutique de chaussures mode à prix abordable, avec collections saisonnières, livraison express et programme de franchise.',
    },
    work: [{ es: 'Sitio web, rebranding y SEO', en: 'Website, rebranding and SEO', fr: 'Site web, refonte de marque et SEO' }],
  },
]

const COPY = {
  es: {
    title: 'Portafolio',
    meta: 'Sitios web que diseñé, rebrandeé y optimicé para SEO: Balfour, ArtCarved, WeGut y X2B Shoes. E-commerce en español, inglés y francés.',
    intro: 'Tiendas en línea que construí, rebrandeé y posicioné en Google, en inglés, español y francés.',
    visit: 'Visitar sitio',
    story: 'Leer la historia completa',
    did: 'Qué hice',
    shot: 'Captura del sitio, diciembre de 2026',
    cta: '¿Quieres un sitio así para tu marca?',
    ctaBtn: 'Hablemos de tu proyecto',
    facts: ['4 marcas', '3 idiomas', 'Web · Rebranding · SEO'],
  },
  en: {
    title: 'Portfolio',
    meta: 'Websites I designed, rebranded and optimised for SEO: Balfour, ArtCarved, WeGut and X2B Shoes. E-commerce in English, Spanish and French.',
    intro: 'Online stores I built, rebranded and ranked on Google, in English, Spanish and French.',
    visit: 'Visit site',
    story: 'Read the full story',
    did: 'What I did',
    shot: 'Screenshot of the site, December 2026',
    cta: 'Want a site like this for your brand?',
    ctaBtn: 'Let’s talk about your project',
    facts: ['4 brands', '3 languages', 'Web · Rebranding · SEO'],
  },
  fr: {
    title: 'Portfolio',
    meta: 'Sites web que j’ai conçus, refondus et optimisés pour le SEO : Balfour, ArtCarved, WeGut et X2B Shoes. E-commerce en anglais, espagnol et français.',
    intro: 'Des boutiques en ligne que j’ai construites, refondues et positionnées sur Google, en anglais, espagnol et français.',
    visit: 'Voir le site',
    story: 'Lire l’histoire complète',
    did: 'Ce que j’ai fait',
    shot: 'Capture du site, décembre 2026',
    cta: 'Vous voulez un site comme celui-ci pour votre marque ?',
    ctaBtn: 'Parlons de votre projet',
    facts: ['4 marques', '3 langues', 'Web · Refonte · SEO'],
  },
} as const

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const c = COPY[locale]
  return buildMetadata({ locale, path: '/portfolio', title: `${c.title}: Balfour, ArtCarved, WeGut, X2B | Youssef El Karmi`, description: c.meta })
}

export default async function Portfolio({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const d = t(locale)
  const c = COPY[locale]
  const crumbs = [
    { name: d.home, url: href(locale, '/') },
    { name: c.title, url: href(locale, '/portfolio') },
  ]
  const pageUrl = absolute(href(locale, '/portfolio'))
  return (
    <>
      <header className="article-cover list-hero article-cover--img">
        <div className="article-cover__bg list-hero__stack list-hero__stack--4" aria-hidden="true">
          {SITES.map((s, i) => (
            <div key={s.key} className="list-hero__pic" style={{ animationDelay: `${i * 6}s` }}>
              <Image src={`/portfolio/${s.key}.jpg`} alt="" width={1440} height={810} priority={i === 0} sizes="100vw" />
            </div>
          ))}
        </div>
        <div className="wrap article-cover__inner">
          <Breadcrumbs items={crumbs} />
          <h1>{c.title}</h1>
          <p className="list-hero__intro">{c.intro}</p>
          <ul className="list-hero__facts">
            {c.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </header>
      <div className="wrap">
        <ol className="pf">
          {SITES.map((s, i) => (
            <li key={s.key} className={`pf-case${i % 2 ? ' pf-case--flip' : ''}`}>
              <figure className="pf-case__shot">
                <div className="pf-browser">
                  <span className="pf-browser__bar" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <span>{s.url.replace(/^https:\/\/(www\.)?/, '')}</span>
                  </span>
                  <span className="pf-browser__view">
                    <Image src={`/portfolio/${s.key}.jpg`} alt={`${s.name}: ${s.about[locale]}`} width={1440} height={810} sizes="(max-width: 900px) 92vw, 640px" />
                  </span>
                </div>
                <figcaption>{c.shot}</figcaption>
              </figure>
              <div className="pf-case__body">
                <p className="kicker">{s.market[locale]}</p>
                <h2>{s.name}</h2>
                <p>{s.about[locale]}</p>
                <h3>{c.did}</h3>
                <ul className="pf-case__work">
                  {s.work.map((w) => (
                    <li key={w.en}>{w[locale]}</li>
                  ))}
                </ul>
                {s.results ? (
                  <ul className="pf-case__results">
                    {s.results.map((r) => (
                      <li key={r.en}>{r[locale]}</li>
                    ))}
                  </ul>
                ) : null}
                {s.stack ? <p className="pf-case__stack">{s.stack}</p> : null}
                <p className="pf-case__links">
                  <a className="btn" href={s.url} target="_blank" rel="noopener">
                    {c.visit} ↗<span className="sr-only"> ({s.name})</span>
                  </a>
                  {s.post ? <Link href={href(locale, `/blog/${s.post}`)}>{c.story}</Link> : null}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <section className="pf-cta">
          <h2>{c.cta}</h2>
          <Link className="btn btn--primary" href={href(locale, '/contact')}>
            {c.ctaBtn}
          </Link>
        </section>
      </div>
      <JsonLd
        data={graph(breadcrumbSchema(crumbs), {
          '@type': 'CollectionPage',
          '@id': `${pageUrl}#page`,
          url: pageUrl,
          name: c.title,
          description: c.meta,
          inLanguage: locale,
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: SITES.map((s, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              item: { '@type': 'WebSite', name: s.name, url: s.url, description: s.about[locale], image: absolute(`/portfolio/${s.key}.jpg`) },
            })),
          },
        })}
      />
    </>
  )
}
