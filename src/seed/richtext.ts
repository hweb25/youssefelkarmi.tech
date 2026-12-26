import { href, type Locale } from '../lib/i18n'
import { affiliateHref } from '../lib/affiliates'
import { SERVICE_PAGES, servicePath } from '../lib/service-pages'

/** Builds Lexical rich-text JSON from simple blocks ("## " prefix = H2, "- " prefix = bullet). */
const text = (t: string) => ({ type: 'text', text: t, format: 0, detail: 0, mode: 'normal', style: '', version: 1 })

/** Internal link targets: "aff:<affiliate key>" (→ /go/<key>, rel sponsored), "blog:<slug>", "service:<Spanish service slug>" or a site path ("/contact"). */
export function resolve(target: string, locale: Locale): string {
  if (target.startsWith('aff:')) return affiliateHref(target.slice(4))
  if (target.startsWith('blog:')) return href(locale, `/blog/${target.slice(5)}`)
  if (target.startsWith('service:')) {
    const slug = target.slice(8)
    for (const s of SERVICE_PAGES) {
      if (s.slug.es === slug) return href(locale, servicePath(locale, s))
      const sub = s.subs.find((x) => x.slug.es === slug)
      if (sub) return href(locale, servicePath(locale, s, sub))
    }
    throw new Error(`Unknown service in article link: ${slug}`)
  }
  return target.startsWith('/') ? href(locale, target) : target
}

/** Plain text with "**bold**" spans. */
function styled(t: string) {
  return t
    .split(/(\*\*[^*]+\*\*)/)
    .filter(Boolean)
    .map((part) => (part.startsWith('**') && part.endsWith('**') ? { ...text(part.slice(2, -2)), format: 1 } : text(part)))
}

/** Text with inline "[label](target)" links and "**bold**". */
function inline(line: string, locale: Locale) {
  const out: any[] = []
  let last = 0
  for (const m of line.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)) {
    if (m.index! > last) out.push(...styled(line.slice(last, m.index)))
    out.push({
      type: 'link',
      version: 3,
      format: '',
      indent: 0,
      direction: 'ltr',
      fields: { linkType: 'custom', url: resolve(m[2], locale), newTab: false },
      children: [text(m[1])],
    })
    last = m.index! + m[0].length
  }
  if (last < line.length) out.push(...styled(line.slice(last)))
  return out
}

const base = { format: '', indent: 0, version: 1, direction: 'ltr' as const }

let blockN = 0
const block = (fields: Record<string, unknown>) => ({
  type: 'block',
  version: 2,
  format: '',
  fields: { id: `b${(++blockN).toString(36)}${Math.random().toString(36).slice(2, 8)}`, blockName: '', ...fields },
})
const cells = (line: string) =>
  line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((c) => c.trim())

/**
 * Line syntax:
 * "## " H2 · "### " H3 · "- " bullet · "1. " numbered · "**x**" bold · "[label](target)" link
 * "![alt](/blog/x.jpg \"caption\")" image · "| a | b |" table rows (first row = header, "|---|" ignored; "Table: caption" line before it)
 * "> text" tip · ">e text" example · ">! text" warning (an optional "**Title**" opens the text)
 * Table cells and callout text are stored as plain strings; Rich.tsx renders "[label](target)" and "**bold**" in them.
 * "%% value | label" key figure (consecutive lines form one row)
 * "@@ youtubeId | title | YYYY-MM-DD upload date | caption" YouTube video (click-to-play, VideoObject schema)
 */
function blocks(lines: string[], locale: Locale) {
  const out: any[] = []
  let caption = ''
  for (const line of lines) {
    const prev = out[out.length - 1]
    const img = line.match(/^!\[([^\]]*)\]\((\S+)(?:\s+"([^"]*)")?\)$/)
    if (img) {
      out.push(block({ blockType: 'figure', src: img[2], alt: img[1], caption: img[3] ?? '' }))
    } else if (line.startsWith('Table: ') || line.startsWith('Tabla: ') || line.startsWith('Tableau : ')) {
      caption = line.slice(line.indexOf(':') + 1).trim()
      if (prev?.type === 'block') prev.fields.open = false
    } else if (line.trim().startsWith('|')) {
      const row = cells(line)
      if (row.every((c) => /^:?-{2,}:?$/.test(c))) continue
      if (prev?.type === 'block' && prev.fields.blockType === 'table' && prev.fields.open) prev.fields.rows.push(row)
      else {
        out.push(block({ blockType: 'table', caption, head: row, rows: [], open: true }))
        caption = ''
      }
    } else if (/^>[e!]?\s/.test(line)) {
      const tone = line[1] === '!' ? 'warning' : line[1] === 'e' ? 'example' : 'tip'
      let body = line.replace(/^>[e!]?\s+/, '')
      let title = ''
      const t = body.match(/^\*\*([^*]+)\*\*\s*/)
      if (t) {
        title = t[1].replace(/[:.]$/, '')
        body = body.slice(t[0].length)
        body = body.charAt(0).toUpperCase() + body.slice(1)
      }
      out.push(block({ blockType: 'callout', tone, title, text: body }))
    } else if (line.startsWith('@@ ')) {
      const [youtubeId, title, uploadDate, caption] = line.slice(3).split('|').map((x) => x.trim())
      out.push(block({ blockType: 'video', youtubeId, title, uploadDate: uploadDate ?? '', caption: caption ?? '' }))
    } else if (line.startsWith('%% ')) {
      const [value, label] = line.slice(3).split('|').map((x) => x.trim())
      if (prev?.type === 'block' && prev.fields.blockType === 'stats') prev.fields.items.push({ value, label })
      else out.push(block({ blockType: 'stats', items: [{ value, label }] }))
    } else if (line.startsWith('## ')) out.push({ ...base, type: 'heading', tag: 'h2', children: inline(line.slice(3), locale) })
    else if (line.startsWith('### ')) out.push({ ...base, type: 'heading', tag: 'h3', children: inline(line.slice(4), locale) })
    else if (/^(- |\d+\. )/.test(line)) {
      const listType = line.startsWith('- ') ? 'bullet' : 'number'
      const item = { ...base, type: 'listitem', value: 1, children: inline(line.replace(/^(- |\d+\. )/, ''), locale) }
      if (prev?.type === 'list' && prev.listType === listType) {
        item.value = prev.children.length + 1
        prev.children.push(item)
      } else out.push({ ...base, type: 'list', listType, start: 1, tag: listType === 'bullet' ? 'ul' : 'ol', children: [item] })
    } else out.push({ ...base, type: 'paragraph', textFormat: 0, children: inline(line, locale) })
  }
  for (const n of out) if (n.type === 'block') delete n.fields.open
  return out
}

/** True when a stored body already uses blocks (images, tables, callouts…). */
export const hasBlocks = (content: unknown): boolean =>
  Array.isArray((content as any)?.root?.children) && (content as any).root.children.some((n: any) => n?.type === 'block')

export const richText = (lines: string[], locale: Locale = 'es') => ({
  root: { type: 'root', format: '', indent: 0, version: 1, direction: 'ltr' as const, children: blocks(lines, locale) },
})
