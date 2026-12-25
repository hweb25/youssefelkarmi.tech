import type { Metadata } from 'next'

import { absolute, href, langTag, type Locale, locales } from './i18n'
import { mediaOf } from './data'
import { ogImagePath } from './og'

type Meta = { title?: string | null; description?: string | null; image?: unknown } | null | undefined

type BuildArgs = {
  locale: Locale
  path: string // internal path without locale, e.g. "/blog/my-post"
  title: string
  description?: string | null
  meta?: Meta
  image?: unknown
  type?: 'website' | 'article' | 'profile'
  publishedTime?: string | null
  modifiedTime?: string | null
  availableLocales?: Locale[]
  noindex?: boolean
  /** Per-locale internal path when the slug differs by language. */
  pathByLocale?: Partial<Record<Locale, string>>
  keywords?: string[]
}

/** Shortens a description to about 158 characters at a word boundary, never mid-word. */
function clip(text: string, max = 158): string {
  const t = text.replace(/\s+/g, ' ').trim()
  if (t.length <= max) return t
  const cut = t.slice(0, max - 1)
  const end = cut.lastIndexOf(' ')
  return (end > 100 ? cut.slice(0, end) : cut).replace(/[\s,;:.\-–—]+$/, '') + '…'
}

export function buildMetadata(a: BuildArgs): Metadata {
  const full = a.meta?.title || a.title
  // Google cuts titles at about 60 characters: drop the brand suffix rather than lose the topic.
  const title = full.length > 62 ? full.replace(/\s*\|\s*Youssef El Karmi$/, '') : full
  const description = clip(a.meta?.description || a.description || '') || undefined
  const img = mediaOf(a.meta?.image) ?? mediaOf(a.image)
  // Pages without their own image get a generated, branded preview card.
  const ogUrl = img?.sizes?.og?.url ?? img?.url ?? ogImagePath(title, a.locale)
  const avail = a.availableLocales ?? [...locales]
  const languages: Record<string, string> = {}
  const pathFor = (l: Locale) => a.pathByLocale?.[l] ?? a.path
  for (const l of avail) languages[langTag[l]] = absolute(href(l, pathFor(l)))
  if (avail.includes('es')) languages['x-default'] = absolute(href('es', pathFor('es')))

  return {
    title,
    description,
    ...(a.keywords?.length ? { keywords: a.keywords } : {}),
    alternates: { canonical: absolute(href(a.locale, a.path)), languages },
    robots: a.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: a.type ?? 'website',
      title,
      description,
      url: absolute(href(a.locale, a.path)),
      siteName: 'Youssef El Karmi',
      locale: ({ es: 'es_MX', en: 'en_US', fr: 'fr_FR' } as const)[a.locale],
      ...(ogUrl ? { images: [{ url: absolute(ogUrl), width: 1200, height: 630, alt: img?.alt || title }] } : {}),
      ...(a.publishedTime ? { publishedTime: a.publishedTime } : {}),
      ...(a.modifiedTime ? { modifiedTime: a.modifiedTime } : {}),
    },
    twitter: { card: 'summary_large_image', title, description, ...(ogUrl ? { images: [absolute(ogUrl)] } : {}) },
  }
}
