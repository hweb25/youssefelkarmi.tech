import { getPost } from '@/lib/data'
import { absolute, href, isLocale } from '@/lib/i18n'
import { lexicalToMarkdown } from '@/lib/markdown'

export const dynamic = 'force-dynamic'

/** Markdown version of a post for AI agents: /es/blog/<slug>.md (rewritten here by next.config). */
export async function GET(_req: Request, { params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params
  if (!isLocale(locale)) return new Response('Not found', { status: 404 })
  const post = await getPost(locale, slug)
  if (!post) return new Response('Not found', { status: 404 })
  const url = absolute(href(locale, `/blog/${slug}`))
  const parts = [
    `# ${post.title}`,
    `Source: ${url}\nAuthor: Youssef El Karmi\nPublished: ${post.publishedAt ?? ''}\nUpdated: ${post.updatedAt}`,
    post.excerpt ?? '',
    post.keyTakeaways?.length ? '## Key takeaways\n\n' + post.keyTakeaways.map((k) => `- ${k.text}`).join('\n') : '',
    lexicalToMarkdown(post.content),
    post.faq?.length ? '## FAQ\n\n' + post.faq.map((f) => `**${f.question}**\n\n${f.answer}`).join('\n\n') : '',
    post.sources?.length ? '## Sources\n\n' + post.sources.map((s) => `- [${s.title}](${s.url})`).join('\n') : '',
  ]
  return new Response(parts.filter(Boolean).join('\n\n') + '\n', {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
      Link: `<${url}>; rel="canonical"`,
      'X-Robots-Tag': 'noindex',
    },
  })
}
