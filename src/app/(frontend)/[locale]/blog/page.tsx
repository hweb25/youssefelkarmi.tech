import Link from 'next/link'

import { CategoryTabs } from '@/components/CategoryTabs'
import { notFound } from 'next/navigation'

import { ArtHead, Breadcrumbs, JsonLd, PostCard, SectionHead } from '@/components/ui'
import { getPosts } from '@/lib/data'
import { href, isLocale, t } from '@/lib/i18n'
import { breadcrumbSchema, graph } from '@/lib/jsonld'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 3600

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ page?: string }> }

const PER_PAGE = 18
const pageOf = (v?: string) => Math.max(1, Math.min(50, parseInt(v ?? '1', 10) || 1))
const PAGE_WORD = { es: 'Página', en: 'Page', fr: 'Page' } as const

export async function generateMetadata({ params, searchParams }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const page = pageOf((await searchParams).page)
  const d = t(locale)
  const suffix = page > 1 ? ` · ${PAGE_WORD[locale]} ${page}` : ''
  return buildMetadata({ locale, path: page > 1 ? `/blog?page=${page}` : '/blog', title: d.blogMetaTitle + suffix, description: d.blogIntro + suffix })
}

export default async function Blog({ params, searchParams }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const page = pageOf((await searchParams).page)
  const d = t(locale)
  const posts = await getPosts(locale, { limit: PER_PAGE, page })
  if (page > 1 && !posts.docs.length) notFound()
  const pageHref = (n: number) => href(locale, n > 1 ? `/blog?page=${n}` : '/blog')
  const crumbs = [
    { name: d.home, url: href(locale, '/') },
    { name: d.blogTitle, url: href(locale, '/blog') },
  ]
  return (
    <div className="wrap">
      <ArtHead art="blog" locale={locale} className="page-head--indigo page-head--list">
        <Breadcrumbs items={crumbs} />
        <SectionHead as="h1" title={d.blogTitle} intro={d.blogIntro} />
      </ArtHead>
      <CategoryTabs locale={locale} />
      {posts.docs.length ? (
        <section aria-labelledby="posts-h">
        <h2 id="posts-h" className="sr-only">{{ es: 'Artículos', en: 'Articles', fr: 'Articles' }[locale]}</h2>
        <div className="grid">
          {posts.docs.map((p, i) => (
            <PostCard key={p.id} post={p} locale={locale} d={d} priority={i < 2} />
          ))}
        </div>
        </section>
      ) : (
        <p className="empty">{d.noPosts}</p>
      )}
      {posts.totalPages > 1 ? (
        <nav className="pager" aria-label={{ es: 'Páginas del blog', en: 'Blog pages', fr: 'Pages du blog' }[locale]}>
          {posts.hasPrevPage ? (
            <Link href={pageHref(page - 1)} rel="prev" className="btn">
              ← {{ es: 'Anteriores', en: 'Newer', fr: 'Précédents' }[locale]}
            </Link>
          ) : (
            <span />
          )}
          <ol>
            {Array.from({ length: posts.totalPages }, (_, i) => i + 1).map((n) => (
              <li key={n}>
                <Link href={pageHref(n)} aria-current={n === page ? 'page' : undefined} aria-label={`${PAGE_WORD[locale]} ${n}`}>
                  {n}
                </Link>
              </li>
            ))}
          </ol>
          {posts.hasNextPage ? (
            <Link href={pageHref(page + 1)} rel="next" className="btn">
              {{ es: 'Más artículos', en: 'More articles', fr: 'Plus d’articles' }[locale]} →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      ) : null}
      <JsonLd data={graph(breadcrumbSchema(crumbs))} />
    </div>
  )
}
