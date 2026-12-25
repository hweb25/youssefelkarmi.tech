import Link from 'next/link'

import { Img } from '@/components/ui'
import { getCategories, getPosts } from '@/lib/data'
import { href, type Locale } from '@/lib/i18n'

const HEAD = { es: 'Explora por tema', en: 'Browse by topic', fr: 'Parcourir par thème' } as const
const POSTS = { es: 'artículos', en: 'articles', fr: 'articles' } as const

/**
 * One animated tile per category: the covers of its three latest posts cross-fade with a slow zoom,
 * like a silent video preview. Empty categories are left out. Motion stops with prefers-reduced-motion.
 */
export async function CategoryTiles({ locale }: { locale: Locale }) {
  const cats = await getCategories(locale)
  const data = await Promise.all(cats.map((c) => getPosts(locale, { limit: 3, category: c.id })))
  const tiles = cats.map((c, i) => ({ c, n: data[i].totalDocs, pics: data[i].docs.map((p) => p.heroImage).filter(Boolean) })).filter((t) => t.n > 0)
  return (
    <section className="cat-tiles" aria-labelledby="cat-tiles-h">
      <h2 id="cat-tiles-h">{HEAD[locale]}</h2>
      <ul className="cat-tiles__grid">
        {tiles.map(({ c, n, pics }, i) => (
          <li key={c.id}>
            <Link href={href(locale, `/blog/category/${c.slug}`)} className="cat-tile">
              <span className={`cat-tile__media cat-tile__media--${pics.length}`} aria-hidden="true">
                {pics.map((m, j) => (
                  <span key={j} className="cat-tile__pic" style={{ animationDelay: `${j * 4 + (i % 3)}s` }}>
                    <Img media={m} size="card" sizes="(max-width: 760px) 90vw, (max-width: 1100px) 45vw, 380px" />
                  </span>
                ))}
              </span>
              <span className="cat-tile__body">
                <span className="cat-tile__count">
                  {n} {POSTS[locale]}
                </span>
                <span className="cat-tile__title">{c.title}</span>
                {c.description ? <span className="cat-tile__desc">{c.description}</span> : null}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
