import type { MetadataRoute } from 'next'

import { getPayloadClient } from '@/lib/data'
import { siteUrl } from '@/lib/i18n'

export const dynamic = 'force-dynamic'

const AI_BOTS: Record<string, string> = {
  GPTBot: 'GPTBot',
  OAISearchBot: 'OAI-SearchBot',
  ChatGPTUser: 'ChatGPT-User',
  ClaudeBot: 'ClaudeBot',
  ClaudeSearchBot: 'Claude-SearchBot',
  ClaudeUser: 'Claude-User',
  PerplexityBot: 'PerplexityBot',
  GoogleExtended: 'Google-Extended',
  ApplebotExtended: 'Applebot-Extended',
}

const PRIVATE = ['/admin', '/api/', '/go/', '/es/buscar', '/en/search', '/es/search', '/fr/recherche', '/fr/search']
// Images live under /api/media/file/: search engines and AI crawlers must be able to fetch them
// (Google Images, og:image previews, article images in structured data).
const PUBLIC = ['/', '/api/media/file/']

export default async function robots(): Promise<MetadataRoute.Robots> {
  // A non-production deployment (e.g. dev.*) must never be indexed.
  if (process.env.NOINDEX === 'true') return { rules: [{ userAgent: '*', disallow: '/' }] }

  let toggles: Record<string, boolean | null | undefined> = {}
  try {
    const payload = await getPayloadClient()
    const s = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
    toggles = (s.aiCrawlers ?? {}) as typeof toggles
  } catch {
    // default: all allowed
  }

  return {
    rules: [
      { userAgent: '*', allow: PUBLIC, disallow: PRIVATE },
      ...Object.entries(AI_BOTS).map(([key, ua]) =>
        toggles[key] === false ? { userAgent: ua, disallow: '/' } : { userAgent: ua, allow: PUBLIC, disallow: PRIVATE },
      ),
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  }
}
