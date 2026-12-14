import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ArtHead, Breadcrumbs, JsonLd, PostCard, SectionHead } from '@/components/ui'
import { getCategories, getPosts } from '@/lib/data'
import { href, isLocale, t } from '@/lib/i18n'
import { breadcrumbSchema, graph } from '@/lib/jsonld'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 3600

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const d = t(locale)
  return buildMetadata({ locale, path: '/blog', title: d.blogMetaTitle, description: d.blogIntro })
}

export default async function Blog({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const d = t(locale)
  const [posts, cats] = await Promise.all([getPosts(locale, { limit: 60 }), getCategories(locale)])
  const crumbs = [
    { name: d.home, url: href(locale, '/') },
    { name: d.blogTitle, url: href(locale, '/blog') },
  ]
  return (
    <div className="wrap">
      <ArtHead art="blog" locale={locale} className="page-head--indigo">
        <Breadcrumbs items={crumbs} />
        <SectionHead as="h1" title={d.blogTitle} intro={d.blogIntro} />
      </ArtHead>
      <nav aria-label={d.categories}>
        <ul className="chips">
          <li>
            <Link href={href(locale, '/blog')} aria-current="page">
              {{ es: 'Todos', en: 'All', fr: 'Tous' }[locale]}
            </Link>
          </li>
          {cats.map((c) => (
            <li key={c.id}>
              <Link href={href(locale, `/blog/category/${c.slug}`)}>{c.title}</Link>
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
      <JsonLd data={graph(breadcrumbSchema(crumbs))} />
    </div>
  )
}
