import Link from 'next/link'
import { Fragment } from 'react'

import { Ad } from '@/components/Ad'
import { CategoryTabs } from '@/components/CategoryTabs'
import { CategoryTiles } from '@/components/CategoryTiles'
import { ListHero } from '@/components/ListHero'
import { notFound } from 'next/navigation'

import { JsonLd, PostCard } from '@/components/ui'
import { getPosts, isCorePost } from '@/lib/data'
import { href, isLocale, t } from '@/lib/i18n'
import { breadcrumbSchema, graph } from '@/lib/jsonld'
import { buildMetadata } from '@/lib/seo'


const PER_PAGE = 18
export const pageOf = (v?: string) => Math.max(1, Math.min(50, parseInt(v ?? '1', 10) || 1))
const pathOf = (n: number) => (n > 1 ? `/blog/page/${n}` : '/blog')
const PAGE_WORD = { es: 'Página', en: 'Page', fr: 'Page' } as const

export async function blogMetadata(locale: string, page: number) {
  if (!isLocale(locale)) return {}
  const d = t(locale)
  const suffix = page > 1 ? ` · ${PAGE_WORD[locale]} ${page}` : ''
  return buildMetadata({ locale, path: pathOf(page), title: d.blogMetaTitle + suffix, description: d.blogIntro + suffix })
}

export async function BlogList({ locale, page }: { locale: string; page: number }) {
  if (!isLocale(locale)) notFound()
  const d = t(locale)
  const posts = await getPosts(locale, { limit: PER_PAGE, page })
  if (page > 1 && !posts.docs.length) notFound()
  const pageHref = (n: number) => href(locale, pathOf(n))
  const crumbs = [
    { name: d.home, url: href(locale, '/') },
    { name: d.blogTitle, url: href(locale, '/blog') },
  ]
  const facts = {
    es: [`${posts.totalDocs} artículos`, 'Español · English · Français', 'Casos reales, sin relleno'],
    en: [`${posts.totalDocs} articles`, 'Español · English · Français', 'Real cases, no filler'],
    fr: [`${posts.totalDocs} articles`, 'Español · English · Français', 'Des cas réels, sans remplissage'],
  }[locale]
  // The blog hero shows the core topics only: no travel/city photos, and no typographic meetup cards.
  const photoPosts = (await getPosts(locale, { limit: 30 })).docs.filter(isCorePost)
  const heroPics = photoPosts.slice(0, 4).map((p) => p.heroImage)
  return (
    <>
      <ListHero crumbs={crumbs} title={page > 1 ? `${d.blogTitle} · ${PAGE_WORD[locale]} ${page}` : d.blogTitle} intro={d.blogIntro} images={heroPics} facts={facts} />
    <div className="wrap">
      {page === 1 ? <CategoryTiles locale={locale} /> : <CategoryTabs locale={locale} />}
      {posts.docs.length ? (
        <section aria-labelledby="posts-h" className="latest">
        <h2 id="posts-h" className="latest__h">{page === 1 ? { es: 'Últimos artículos', en: 'Latest articles', fr: 'Derniers articles' }[locale] : { es: 'Artículos', en: 'Articles', fr: 'Articles' }[locale]}</h2>
        <div className="grid">
          {posts.docs.map((p, i) => (
            <Fragment key={p.id}>
              {i === 7 ? <Ad position="listMiddle" locale={locale} /> : null}
              <PostCard post={p} locale={locale} d={d} priority={i < 2} />
            </Fragment>
          ))}
        </div>
        {posts.docs.length >= 3 ? <Ad position="listBottom" locale={locale} /> : null}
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
    </>
  )
}
