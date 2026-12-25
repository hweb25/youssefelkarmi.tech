import type { MetadataRoute } from 'next'

import { getPayloadClient } from '@/lib/data'
import { absolute, href, langTag, type Locale, locales } from '@/lib/i18n'
import { SERVICE_PAGES, servicePath } from '@/lib/service-pages'

export const dynamic = 'force-dynamic'

const alt = (path: string, avail: readonly Locale[] = locales) =>
  Object.fromEntries(avail.map((l) => [langTag[l], absolute(href(l, path))]))

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const payload = await getPayloadClient()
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
  const [postsEs, postsEn, postsFr, cats, pages, settings] = await Promise.all([
    payload.find({
      collection: 'posts',
      locale: 'es',
      where: { _status: { equals: 'published' } },
      limit: 5000,
      depth: 1,
      select: { slug: true, updatedAt: true, heroImage: true, categories: true },
    }),
    translated('en'),
    translated('fr'),
    payload.find({ collection: 'categories', limit: 100, select: { slug: true, updatedAt: true } }),
    payload.find({ collection: 'pages', where: { _status: { equals: 'published' } }, limit: 500, select: { slug: true, updatedAt: true } }),
    payload.findGlobal({ slug: 'site-settings', depth: 0 }).catch(() => null),
  ])

  // Real last-modified dates (a lastmod of "now" on every request teaches Google to ignore lastmod).
  const max = (a: string | undefined, b: string | undefined) => (!a ? b : !b ? a : a > b ? a : b)
  let latest: string | undefined
  const catUpdated = new Map<string, string>()
  for (const p of postsEs.docs) {
    latest = max(latest, p.updatedAt)
    for (const c of (p as any).categories ?? []) {
      const id = String(typeof c === 'object' ? c?.id : c)
      catUpdated.set(id, max(catUpdated.get(id), p.updatedAt) as string)
    }
  }
  const siteUpdated = max((settings as any)?.updatedAt, undefined) ?? latest

  const staticPaths = ['/', '/about', '/experience', '/portfolio', '/blog', '/services', '/contact']
  const entries: MetadataRoute.Sitemap = []

  for (const p of staticPaths)
    for (const l of locales)
      entries.push({
        url: absolute(href(l, p)),
        lastModified: p === '/' || p === '/blog' ? latest : siteUpdated,
        changeFrequency: p === '/blog' ? 'daily' : 'weekly',
        priority: p === '/' ? 1 : 0.8,
        alternates: { languages: alt(p) },
      })

  // Service and subservice landing pages (slugs differ per language)
  for (const s of SERVICE_PAGES)
    for (const sub of [undefined, ...s.subs])
      for (const l of locales)
        entries.push({
          url: absolute(href(l, servicePath(l, s, sub))),
          lastModified: siteUpdated,
          changeFrequency: 'monthly',
          priority: sub ? 0.8 : 0.9,
          alternates: { languages: Object.fromEntries(locales.map((x) => [langTag[x], absolute(href(x, servicePath(x, s, sub)))])) },
        })

  const enSlugs = new Set(postsEn.docs.map((p) => p.slug))
  const frSlugs = new Set(postsFr.docs.map((p) => p.slug))

  for (const p of postsEs.docs) {
    const path = `/blog/${p.slug}`
    const avail: Locale[] = ['es', ...(enSlugs.has(p.slug) ? (['en'] as const) : []), ...(frSlugs.has(p.slug) ? (['fr'] as const) : [])]
    const img = typeof p.heroImage === 'object' && p.heroImage?.url ? [absolute(p.heroImage.url)] : undefined
    for (const l of avail)
      entries.push({ url: absolute(href(l, path)), lastModified: p.updatedAt, changeFrequency: 'monthly', priority: 0.7, images: img, alternates: { languages: alt(path, avail) } })
  }
  // Category hubs: only those with at least one published post (an empty hub is thin content).
  for (const c of cats.docs) {
    const updated = catUpdated.get(String(c.id))
    if (!updated) continue
    const path = `/blog/category/${c.slug}`
    for (const l of locales)
      entries.push({ url: absolute(href(l, path)), lastModified: updated, changeFrequency: 'weekly', priority: 0.6, alternates: { languages: alt(path) } })
  }
  for (const p of pages.docs)
    for (const l of locales) entries.push({ url: absolute(href(l, `/${p.slug}`)), lastModified: p.updatedAt, changeFrequency: 'yearly', priority: 0.3 })

  return entries
}
