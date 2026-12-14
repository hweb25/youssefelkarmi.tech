import Link from 'next/link'
import { notFound } from 'next/navigation'

import type { ArtKind } from '@/components/SectionArt'
import { ArtHead, Breadcrumbs, JsonLd, PostCard, SectionHead } from '@/components/ui'
import { getCategories, getCategory, getPosts } from '@/lib/data'
import { href, isLocale, t } from '@/lib/i18n'
import { breadcrumbSchema, graph } from '@/lib/jsonld'
import { PROJECTS_BY_CATEGORY } from '@/lib/projects'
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
  return buildMetadata({ locale, path: `/blog/category/${slug}`, title: `${cat.title}: ${t(locale).categoryMetaSuffix} | Youssef El Karmi`,
    description: [cat.description, { es: 'Artículos prácticos de Youssef El Karmi con casos reales.', en: 'Practical articles by Youssef El Karmi with real cases.', fr: 'Articles pratiques de Youssef El Karmi avec des cas réels.' }[locale]].filter(Boolean).join(' '),
  })
}

const CATEGORY_ART: Record<string, ArtKind> = {
  'product-management': 'product',
  ecommerce: 'ecommerce',
  'crm-lealtad': 'ecommerce',
  'seo-geo': 'seo',
  'ia-para-negocios': 'web',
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
              <li key={pr.name} className="project">
                <h3>
                  {pr.url ? (
                    <a href={pr.url} target="_blank" rel="noopener">
                      {pr.name}
                    </a>
                  ) : (
                    pr.name
                  )}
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
          name: cat.title,
          description: cat.description,
          hasPart: posts.docs.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: href(locale, `/blog/${p.slug}`) })),
        })}
      />
    </div>
  )
}
