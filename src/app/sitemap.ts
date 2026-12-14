import type { MetadataRoute } from 'next'

import { getPayloadClient } from '@/lib/data'
import { absolute, href, langTag, type Locale, locales } from '@/lib/i18n'
import { SERVICE_PAGES, servicePath } from '@/lib/service-pages'

export const dynamic = 'force-dynamic'

const alt = (path: string, avail: readonly Locale[] = locales) =>
  Object.fromEntries(avail.map((l) => [langTag[l], absolute(href(l, path))]))

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const payload = await getPayloadClient()
  const now = new Date().toISOString()
  const staticPaths = ['/', '/about', '/experience', '/blog', '/services', '/contact']
  const entries: MetadataRoute.Sitemap = []

  for (const p of staticPaths)
    for (const l of locales)
      entries.push({ url: absolute(href(l, p)), lastModified: now, changeFrequency: p === '/blog' ? 'daily' : 'weekly', priority: p === '/' ? 1 : 0.8, alternates: { languages: alt(p) } })

  // Service and subservice landing pages (slugs differ per language)
  for (const s of SERVICE_PAGES)
    for (const sub of [undefined, ...s.subs])
      for (const l of locales)
        entries.push({
          url: absolute(href(l, servicePath(l, s, sub))),
          lastModified: now,
          changeFrequency: 'monthly',
          priority: sub ? 0.8 : 0.9,
          alternates: { languages: Object.fromEntries(locales.map((x) => [langTag[x], absolute(href(x, servicePath(x, s, sub)))])) },
        })

  const translated = (locale: 'en' | 'fr') =>
    payload.find({
      collection: 'posts',
      locale,
      fallbackLocale: false,
      where: { and: [{ _status: { equals: 'published' } }, { title: { exists: true } }] },
      limit: 5000,
      depth: 0,
      select: { slug: true },
    })
  const [postsEs, postsEn, postsFr, cats, pages] = await Promise.all([
    payload.find({ collection: 'posts', locale: 'es', where: { _status: { equals: 'published' } }, limit: 5000, depth: 1, select: { slug: true, updatedAt: true, heroImage: true } }),
    translated('en'),
    translated('fr'),
    payload.find({ collection: 'categories', limit: 100, select: { slug: true, updatedAt: true } }),
    payload.find({ collection: 'pages', where: { _status: { equals: 'published' } }, limit: 500, select: { slug: true, updatedAt: true } }),
  ])
  const enSlugs = new Set(postsEn.docs.map((p) => p.slug))
  const frSlugs = new Set(postsFr.docs.map((p) => p.slug))

  for (const p of postsEs.docs) {
    const path = `/blog/${p.slug}`
    const avail: Locale[] = ['es', ...(enSlugs.has(p.slug) ? (['en'] as const) : []), ...(frSlugs.has(p.slug) ? (['fr'] as const) : [])]
    const img = typeof p.heroImage === 'object' && p.heroImage?.url ? [absolute(p.heroImage.url)] : undefined
    for (const l of avail)
      entries.push({ url: absolute(href(l, path)), lastModified: p.updatedAt, changeFrequency: 'monthly', priority: 0.7, images: img, alternates: { languages: alt(path, avail) } })
  }
  for (const c of cats.docs)
    for (const l of locales) entries.push({ url: absolute(href(l, `/blog/category/${c.slug}`)), lastModified: c.updatedAt, changeFrequency: 'weekly', priority: 0.6 })
  for (const p of pages.docs)
    for (const l of locales) entries.push({ url: absolute(href(l, `/${p.slug}`)), lastModified: p.updatedAt, changeFrequency: 'yearly', priority: 0.3 })

  return entries
}
