import config from '@payload-config'
import { getPayload, type Where } from 'payload'
import { cache } from 'react'

import type { Media, Post } from '@/payload-types'

import type { Locale } from './i18n'

export const getPayloadClient = cache(async () => getPayload({ config }))

/** English content is only shown where an English translation exists (no ES fallback on EN URLs). */
const fallbackFor = (locale: Locale) => (locale === 'es' ? undefined : false)
const translatedWhere = (locale: Locale): Where => (locale === 'es' ? {} : { title: { exists: true } })

export const getSettings = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'site-settings', locale, depth: 1 })
})

export const getNavigation = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'navigation', locale, depth: 0 })
})

export const getGlobal = cache(async <S extends 'home-page' | 'about-page'>(slug: S, locale: Locale) => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug, locale, depth: 2 })
})

/** Travel, city and meetup topics: kept off the featured spots so the home page leads with tech and remote work. */
export const NON_CORE_CATEGORIES = ['viajes', 'quintana-roo', 'meetups-merida']
export const isCorePost = (p: { categories?: unknown[] | null }) =>
  !(p.categories ?? []).some((c) => typeof c === 'object' && c !== null && NON_CORE_CATEGORIES.includes((c as { slug?: string }).slug ?? ''))

export const getPosts = cache(
  async (locale: Locale, opts: { limit?: number; page?: number; category?: string | number; exclude?: number } = {}) => {
    const payload = await getPayloadClient()
    const and: Where[] = [{ _status: { equals: 'published' } }, translatedWhere(locale)]
    if (opts.category) and.push({ categories: { in: [opts.category] } })
    if (opts.exclude) and.push({ id: { not_equals: opts.exclude } })
    return payload.find({
      collection: 'posts',
      locale,
      fallbackLocale: fallbackFor(locale),
      where: { and },
      sort: '-publishedAt',
      limit: opts.limit ?? 12,
      page: opts.page ?? 1,
      depth: 1,
      select: { title: true, slug: true, excerpt: true, heroImage: true, publishedAt: true, readingTime: true, categories: true, updatedAt: true },
    })
  },
)

export const getPost = cache(async (locale: Locale, slug: string) => {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'posts',
    locale,
    fallbackLocale: fallbackFor(locale),
    where: { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }, translatedWhere(locale)] },
    limit: 1,
    depth: 2,
  })
  return (res.docs[0] as Post | undefined) ?? null
})

/** Which locales have a published translation of a post (for hreflang). */
export const getPostLocales = cache(async (slug: string): Promise<Locale[]> => {
  const payload = await getPayloadClient()
  const out: Locale[] = ['es']
  for (const l of ['en', 'fr'] as const) {
    const res = await payload.find({
      collection: 'posts',
      locale: l,
      fallbackLocale: false,
      where: { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }, { title: { exists: true } }] },
      limit: 1,
      depth: 0,
      select: { slug: true },
    })
    if (res.totalDocs > 0) out.push(l)
  }
  return out
})

export const getCategory = cache(async (locale: Locale, slug: string) => {
  const payload = await getPayloadClient()
  const res = await payload.find({ collection: 'categories', locale, where: { slug: { equals: slug } }, limit: 1 })
  return res.docs[0] ?? null
})

export const getCategories = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  return (await payload.find({ collection: 'categories', locale, sort: 'order', limit: 50 })).docs
})

export const getPage = cache(async (locale: Locale, slug: string) => {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'pages',
    locale,
    where: { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] },
    limit: 1,
  })
  return res.docs[0] ?? null
})

export const getLegalPages = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  return (
    await payload.find({
      collection: 'pages',
      locale,
      where: { and: [{ kind: { equals: 'legal' } }, { _status: { equals: 'published' } }] },
      limit: 10,
      select: { title: true, slug: true },
    })
  ).docs
})

/** Looks up a redirect created in the admin (Redirects collection) for a path. */
export const findRedirect = cache(async (path: string) => {
  const payload = await getPayloadClient()
  const res = await payload.find({ collection: 'redirects', where: { from: { equals: path } }, limit: 1, depth: 1 })
  const r = res.docs[0]
  if (!r?.to) return null
  if (r.to.type === 'custom') return r.to.url ?? null
  const ref = r.to.reference
  const doc = ref?.value
  if (doc && typeof doc === 'object' && 'slug' in doc) {
    return ref?.relationTo === 'posts' ? `/es/blog/${doc.slug}` : `/es/${doc.slug}`
  }
  return null
})

export const mediaOf = (m: unknown): Media | null => (m && typeof m === 'object' && 'url' in m ? (m as Media) : null)
