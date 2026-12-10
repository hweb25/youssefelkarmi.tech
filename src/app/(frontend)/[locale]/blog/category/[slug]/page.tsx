import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Breadcrumbs, JsonLd, PostCard, SectionHead } from '@/components/ui'
import { getCategories, getCategory, getPosts } from '@/lib/data'
import { href, isLocale, t } from '@/lib/i18n'
import { breadcrumbSchema, graph } from '@/lib/jsonld'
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
  return buildMetadata({ locale, path: `/blog/category/${slug}`, title: `${cat.title} | Blog`, description: cat.description })
}

/** Category = pillar hub that links to every cluster post in the topic. */
export default async function CategoryPage({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()
  const cat = await getCategory(locale, slug)
  if (!cat) notFound()
  const d = t(locale)
  const [posts, cats] = await Promise.all([getPosts(locale, { limit: 100, category: cat.id }), getCategories(locale)])
  const crumbs = [
    { name: d.home, url: href(locale, '/') },
    { name: d.blogTitle, url: href(locale, '/blog') },
    { name: cat.title, url: href(locale, `/blog/category/${slug}`) },
  ]
  return (
    <div className="wrap">
      <div className="page-head page-head--indigo">
        <Breadcrumbs items={crumbs} />
        <SectionHead as="h1" title={cat.title} intro={cat.description} />
      </div>
      <nav aria-label={d.categories}>
        <ul className="chips">
          <li>
            <Link href={href(locale, '/blog')}>{locale === 'es' ? 'Todos' : 'All'}</Link>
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
