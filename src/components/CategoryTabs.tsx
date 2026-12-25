import Link from 'next/link'

import { getCategories, getPosts } from '@/lib/data'
import { href, type Locale } from '@/lib/i18n'

const ALL = { es: 'Todos', en: 'All', fr: 'Tous' } as const
const LABEL = { es: 'Categorías del blog', en: 'Blog categories', fr: 'Catégories du blog' } as const
const POSTS = { es: 'artículos', en: 'articles', fr: 'articles' } as const

/** Blog category tabs with post counts; empty categories are left out. `current` is a category slug, or undefined for "All". */
export async function CategoryTabs({ locale, current }: { locale: Locale; current?: string }) {
  const [cats, all] = await Promise.all([getCategories(locale), getPosts(locale, { limit: 1 })])
  const counts = await Promise.all(cats.map((c) => getPosts(locale, { limit: 1, category: c.id }).then((r) => r.totalDocs)))
  const tabs = [
    { key: 'all', label: ALL[locale], url: href(locale, '/blog'), n: all.totalDocs, on: !current },
    ...cats.map((c, i) => ({ key: String(c.id), label: c.title, url: href(locale, `/blog/category/${c.slug}`), n: counts[i], on: c.slug === current })),
  ].filter((t) => t.n > 0)
  return (
    <nav aria-label={LABEL[locale]} className="tabs">
      <ul className="tabs__list">
        {tabs.map((t) => (
          <li key={t.key}>
            <Link href={t.url} className="tab" aria-current={t.on ? 'page' : undefined}>
              <span>{t.label}</span>
              <span className="tab__n" aria-label={`${t.n} ${POSTS[locale]}`}>
                {t.n}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
