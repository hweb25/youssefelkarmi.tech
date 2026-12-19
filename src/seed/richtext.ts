import { href, type Locale } from '../lib/i18n'
import { SERVICE_PAGES, servicePath } from '../lib/service-pages'

/** Builds Lexical rich-text JSON from simple blocks ("## " prefix = H2, "- " prefix = bullet). */
const text = (t: string) => ({ type: 'text', text: t, format: 0, detail: 0, mode: 'normal', style: '', version: 1 })

/** Internal link targets: "blog:<slug>", "service:<Spanish service slug>" or a site path ("/contact"). */
function resolve(target: string, locale: Locale): string {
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

/** Text with inline "[label](target)" links. */
function inline(line: string, locale: Locale) {
  const out: any[] = []
  let last = 0
  for (const m of line.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)) {
    if (m.index! > last) out.push(text(line.slice(last, m.index)))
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
  if (last < line.length) out.push(text(line.slice(last)))
  return out
}

const base = { format: '', indent: 0, version: 1, direction: 'ltr' as const }

function blocks(lines: string[], locale: Locale) {
  const out: any[] = []
  for (const line of lines) {
    if (line.startsWith('## ')) out.push({ ...base, type: 'heading', tag: 'h2', children: inline(line.slice(3), locale) })
    else if (line.startsWith('### ')) out.push({ ...base, type: 'heading', tag: 'h3', children: inline(line.slice(4), locale) })
    else if (line.startsWith('- ')) {
      const item = { ...base, type: 'listitem', value: 1, children: inline(line.slice(2), locale) }
      const prev = out[out.length - 1]
      if (prev?.type === 'list') {
        item.value = prev.children.length + 1
        prev.children.push(item)
      } else out.push({ ...base, type: 'list', listType: 'bullet', start: 1, tag: 'ul', children: [item] })
    } else out.push({ ...base, type: 'paragraph', textFormat: 0, children: inline(line, locale) })
  }
  return out
}

export const richText = (lines: string[], locale: Locale = 'es') => ({
  root: { type: 'root', format: '', indent: 0, version: 1, direction: 'ltr' as const, children: blocks(lines, locale) },
})
