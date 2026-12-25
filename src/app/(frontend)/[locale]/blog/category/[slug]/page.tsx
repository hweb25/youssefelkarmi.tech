import Link from 'next/link'
import { notFound } from 'next/navigation'

import type { ArtKind } from '@/components/SectionArt'
import { ArtHead, Breadcrumbs, JsonLd, PostCard, SectionHead } from '@/components/ui'
import { getCategories, getCategory, getPosts } from '@/lib/data'
import { absolute, href, isLocale, langTag, t } from '@/lib/i18n'
import { breadcrumbSchema, graph } from '@/lib/jsonld'
import { PROJECTS_BY_CATEGORY } from '@/lib/projects'
import { scale } from '@/lib/scale'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 3600
export const dynamicParams = true
export function generateStaticParams() {
  return []
}

type Props = { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const cat = await getCategory(locale, slug)
  if (!cat) return {}
  const desc = cat.description ?? ''
  const extra = { es: 'Artículos prácticos de Youssef El Karmi con casos reales.', en: 'Practical articles by Youssef El Karmi with real cases.', fr: 'Articles pratiques de Youssef El Karmi avec des cas réels.' }[locale]
  // An empty hub is thin content: keep it out of the index until it has posts.
  const count = (await getPosts(locale, { limit: 1, category: cat.id })).totalDocs
  return buildMetadata({
    locale,
    path: `/blog/category/${slug}`,
    title: `${cat.title}: ${t(locale).categoryMetaSuffix} | Youssef El Karmi`,
    // The generic sentence only fills short descriptions; long ones stay whole instead of being cut.
    description: desc.length >= 110 ? desc : [desc, extra].filter(Boolean).join(' '),
    noindex: count === 0,
  })
}

const CATEGORY_ART: Record<string, ArtKind> = {
  'product-management': 'product',
  ecommerce: 'ecommerce',
  'crm-lealtad': 'ecommerce',
  'seo-geo': 'seo',
  'ia-para-negocios': 'web',
  'experiencia-profesional': 'product',
}

/** The pillar guide of each hub, shown first as "start here" (internal link to the strongest page of the cluster). */
const PILLAR: Record<string, string> = {
  'seo-geo': 'seo-en-mexico-guia-para-empresas',
  'automatizacion-ia': 'automatizacion-de-procesos-con-ia',
  'marketing-automation-ia': 'automatizacion-de-marketing-con-ia',
  'ia-para-negocios': 'casos-de-uso-de-ia-para-negocios',
  'crm-lealtad': 'crm-omnicanal-unificar-datos-de-clientes',
  'product-management': 'que-hace-un-product-owner',
  ecommerce: 'ia-en-ecommerce-de-punta-a-punta',
  viajes: 'tulum-vs-playa-del-carmen-vs-merida-trabajo-remoto',
  'quintana-roo': 'coworking-en-tulum',
  'meetups-merida': 'meetup-wordpress-merida-inicio-de-la-comunidad',
}

/** Category = pillar hub that links to every cluster post in the topic. */
export default async function CategoryPage({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()
  const cat = await getCategory(locale, slug)
  if (!cat) notFound()
  const d = t(locale)
  const [posts, cats] = await Promise.all([getPosts(locale, { limit: 100, category: cat.id }), getCategories(locale)])
  const projects = PROJECTS_BY_CATEGORY[slug] ?? []
  const pillar = posts.docs.find((p) => p.slug === PILLAR[slug])
  const crumbs = [
    { name: d.home, url: href(locale, '/') },
    { name: d.blogTitle, url: href(locale, '/blog') },
    { name: cat.title, url: href(locale, `/blog/category/${slug}`) },
  ]
  return (
    <div className="wrap">
      <ArtHead art={CATEGORY_ART[cat.slug ?? ''] ?? 'blog'} locale={locale}>
        <Breadcrumbs items={crumbs} />
        <SectionHead as="h1" title={cat.title} intro={cat.description} />
        {pillar ? (
          <p className="cat-pillar">
            <strong>{{ es: 'Empieza aquí:', en: 'Start here:', fr: 'Commencez ici :' }[locale]}</strong>{' '}
            <Link href={href(locale, `/blog/${pillar.slug}`)}>{pillar.title}</Link>
          </p>
        ) : null}
      </ArtHead>
      <nav aria-label={d.categories}>
        <ul className="chips">
          <li>
            <Link href={href(locale, '/blog')}>{{ es: 'Todos', en: 'All', fr: 'Tous' }[locale]}</Link>
          </li>
          {cats.map((c) => (
            <li key={c.id}>
              <Link href={href(locale, `/blog/category/${c.slug}`)} aria-current={c.id === cat.id ? 'page' : undefined}>
                {c.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {projects.length ? (
        <section className="projects" aria-labelledby="projects-title">
          <h2 id="projects-title">{{ es: 'Proyectos en los que he trabajado', en: "Projects I've worked on", fr: 'Projets sur lesquels j’ai travaillé' }[locale]}</h2>
          <ul className="projects__list">
            {projects.map((pr) => (
              <li key={pr.name.en} className="project">
                <h3>
                  {pr.name[locale]}
                  {pr.scale ? scale(pr.scale, locale) : ''}
                </h3>
                <p className="project__role">{pr.role[locale]}</p>
                <p className="project__note">{pr.note[locale]}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {posts.docs.length ? (
        <div className="grid">
          {posts.docs.map((p, i) => (
            <PostCard key={p.id} post={p} locale={locale} d={d} priority={i < 2} />
          ))}
        </div>
      ) : (
        <p className="empty">{d.noPosts}</p>
      )}
      <JsonLd
        data={graph(breadcrumbSchema(crumbs), {
          '@type': 'CollectionPage',
          '@id': `${absolute(href(locale, `/blog/category/${slug}`))}#collection`,
          url: absolute(href(locale, `/blog/category/${slug}`)),
          name: cat.title,
          description: cat.description,
          inLanguage: langTag[locale],
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: posts.docs.length,
            itemListElement: posts.docs.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: absolute(href(locale, `/blog/${p.slug}`)), name: p.title })),
          },
        })}
      />
    </div>
  )
}
