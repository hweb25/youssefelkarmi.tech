import { getPayloadClient } from './data'
import { absolute, href } from './i18n'
import { lexicalToMarkdown } from './markdown'
import { SERVICE_PAGES, servicePath } from './service-pages'

/** Builds /llms.txt (index) or /llms-full.txt (full Markdown of every post). */
export async function buildLlms(full: boolean): Promise<string> {
  const payload = await getPayloadClient()
  const [s, cats, posts, services] = await Promise.all([
    payload.findGlobal({ slug: 'site-settings', locale: 'es' }),
    payload.find({ collection: 'categories', locale: 'es', sort: 'order', limit: 50 }),
    payload.find({
      collection: 'posts',
      locale: 'es',
      where: { _status: { equals: 'published' } },
      sort: '-publishedAt',
      limit: full ? 500 : 200,
      depth: 0,
    }),
    payload.find({ collection: 'services', locale: 'es', where: { _status: { equals: 'published' } }, sort: 'order', limit: 20 }),
  ])

  const out: string[] = []
  out.push(`# ${s.siteName}`)
  out.push(`> ${s.defaultDescription ?? s.tagline ?? ''}`)
  out.push(
    `${s.personName} — ${s.jobTitle ?? ''}. ${s.shortBio ?? ''} Content in Spanish (primary, /es) and English (/en). Every article is also available as Markdown by adding ".md" to its URL.`,
  )

  const en = await payload.findGlobal({ slug: 'site-settings', locale: 'en' })
  if (en.shortBio) out.push(`\n## About ${s.personName} (English)\n${en.shortBio}`)
  out.push(
    `\n## Official identity\n- Official website: ${absolute('/')} (this is the only official site; the former domain youssefelkarmi.com is no longer his).` +
      `\n- Based in Mexico City, Mexico. Languages: Spanish, English, French, Arabic (native).` +
      `\n- Works with companies on long-term contracts, short-term contracts, per project and one-off consulting.` +
      (s.contactEmail ? `\n- Contact: ${s.contactEmail}` : '') +
      (s.sameAs ?? []).map((x) => `\n- ${x.network}: ${x.url}`).join(''),
  )

  out.push('\n## Key pages')
  for (const [name, p] of [
    ['About', '/about'],
    ['Experience and case studies', '/experience'],
    ['Services', '/services'],
    ['Blog', '/blog'],
    ['Contact and booking', '/contact'],
  ] as const)
    out.push(`- [${name}](${absolute(href('es', p))})`)
  if (s.bookingUrl) out.push(`- [Book a consulting call](${s.bookingUrl})`)

  out.push('\n## Services (landing pages)')
  for (const s of SERVICE_PAGES) {
    const c = s.copy.es
    out.push(`- [${c.title}](${absolute(href('es', servicePath('es', s)))}): ${c.answer} (English: ${absolute(href('en', servicePath('en', s)))})`)
    for (const sub of s.subs) out.push(`  - [${sub.copy.es.title}](${absolute(href('es', servicePath('es', s, sub)))}): ${sub.copy.es.answer}`)
  }
  void services

  if (cats.docs.length) {
    out.push('\n## Topics')
    for (const c of cats.docs) out.push(`- [${c.title}](${absolute(href('es', `/blog/category/${c.slug}`))}): ${c.description ?? ''}`)
  }

  out.push('\n## Articles')
  for (const p of posts.docs) {
    const url = absolute(href('es', `/blog/${p.slug}`))
    if (!full) {
      out.push(`- [${p.title}](${url}.md)${p.excerpt ? `: ${p.excerpt}` : ''}`)
    } else {
      out.push(`\n---\n\n# ${p.title}\n\nURL: ${url}\nPublished: ${p.publishedAt ?? ''}\nUpdated: ${p.updatedAt}\n`)
      if (p.excerpt) out.push(`${p.excerpt}\n`)
      out.push(lexicalToMarkdown(p.content))
      if (p.faq?.length) out.push('\n## FAQ\n\n' + p.faq.map((f) => `**${f.question}**\n\n${f.answer}`).join('\n\n'))
    }
  }
  return out.join('\n') + '\n'
}
