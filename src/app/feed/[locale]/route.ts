import { getPosts, getSettings } from '@/lib/data'
import { absolute, href, isLocale, langTag } from '@/lib/i18n'

export const dynamic = 'force-dynamic'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export async function GET(_req: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) return new Response('Not found', { status: 404 })
  const [s, posts] = await Promise.all([getSettings(locale), getPosts(locale, { limit: 50 })])
  const self = absolute(`/feed/${locale}`)
  const items = posts.docs
    .map((p) => {
      const url = absolute(href(locale, `/blog/${p.slug}`))
      return `<item><title>${esc(p.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid>${
        p.publishedAt ? `<pubDate>${new Date(p.publishedAt).toUTCString()}</pubDate>` : ''
      }${p.excerpt ? `<description>${esc(p.excerpt)}</description>` : ''}</item>`
    })
    .join('')
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${esc(
    s.siteName,
  )}</title><link>${absolute(href(locale, '/blog'))}</link><description>${esc(s.defaultDescription ?? '')}</description><language>${
    langTag[locale].toLowerCase()
  }</language><atom:link href="${self}" rel="self" type="application/rss+xml"/>${items}</channel></rss>`
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': 'public, max-age=1800' } })
}
