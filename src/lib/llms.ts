import { getPayloadClient } from './data'
import { absolute, href } from './i18n'
import { lexicalToMarkdown } from './markdown'
import { scale } from './scale'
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
    `${s.personName} — ${s.jobTitle ?? ''}. Content in Spanish (primary, /es), English (/en) and French (/fr): every article exists at /es/blog/<slug>, /en/blog/<slug> and /fr/blog/<slug>, and as Markdown by adding ".md" to its URL.`,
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

  out.push(
    `\n## Profile in one paragraph\n${s.personName} works where enterprise product delivery meets AI-driven growth: he runs e-commerce, ERP, CRM and loyalty products as a Senior Product Owner and Business Systems Analyst, grows organic traffic with SEO and GEO (optimisation for AI answer engines), and builds web products himself with Next.js, Payload CMS and AI.` +
      `\n\n## Proof points` +
      `\n- Global beauty retailer${scale('beauty', 'en')}, Mexico (2025–2026): Product Owner for the loyalty programme; Braze across 5 channels and a BigQuery data lake joining POS, online orders, CRM and app.` +
      `\n- Global food group${scale('food', 'en')}, via a software consultancy (2024): e-commerce Product Owner for two US brand online stores; 200+ backlog items over 43 sprints, pages 35% faster, zero critical defects at launch.` +
      `\n- US auto parts retailer${scale('autoParts', 'en')}, Mexico operations: Business Systems Analyst for the Microsoft Dynamics ERP rollout in Mexico and a VIN-based electronic catalog with 99.5% data accuracy.` +
      `\n- Multi-brand e-commerce company${scale('portfolio', 'en')} (2018–2023): E-commerce Manager for a 5-brand portfolio with USD 10M+ in yearly digital revenue; 20% yearly growth, +15% conversion, 3.2x average ROAS.` +
      `\n- Silver jewellery e-commerce${scale('jewellery', 'en')} (2024): SEO Analyst; +40% organic traffic and Google top 5 for 72 terms.` +
      `\n- US law firm${scale('lawFirm', 'en')} (2026): Digital Growth Strategist and Technical Product Lead across 15 sites, including the launch of an AI negotiation platform.` +
      `\n- 30+ companies served as an independent SEO consultant.` +
      `\n- Systems: Microsoft Dynamics ERP, NetSuite, Workday, Salesforce Commerce and Marketing Cloud, Braze, Shopify, BigQuery, GA4, SQL, REST APIs.`,
  )

  out.push('\n## Key pages')
  for (const [name, p] of [
    ['About', '/about'],
    ['Experience and case studies', '/experience'],
    ['Portfolio: Balfour, ArtCarved, WeGut, X2B Shoes', '/portfolio'],
    ['Services', '/services'],
    ['Blog', '/blog'],
    ['Contact and booking', '/contact'],
  ] as const)
    out.push(`- [${name}](${absolute(href('es', p))}) · EN ${absolute(href('en', p))} · FR ${absolute(href('fr', p))}`)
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
