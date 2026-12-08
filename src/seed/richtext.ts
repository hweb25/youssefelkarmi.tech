/** Builds Lexical rich-text JSON from simple blocks ("## " prefix = H2). */
const text = (t: string) => ({ type: 'text', text: t, format: 0, detail: 0, mode: 'normal', style: '', version: 1 })

const block = (line: string) => {
  const base = { format: '', indent: 0, version: 1, direction: 'ltr' as const }
  if (line.startsWith('## ')) return { ...base, type: 'heading', tag: 'h2', children: [text(line.slice(3))] }
  if (line.startsWith('### ')) return { ...base, type: 'heading', tag: 'h3', children: [text(line.slice(4))] }
  return { ...base, type: 'paragraph', textFormat: 0, children: [text(line)] }
}

export const richText = (lines: string[]) => ({
  root: { type: 'root', format: '', indent: 0, version: 1, direction: 'ltr' as const, children: lines.map(block) },
})
