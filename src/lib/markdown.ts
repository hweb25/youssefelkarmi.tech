/* eslint-disable @typescript-eslint/no-explicit-any */
/** Minimal Lexical → Markdown for agents and llms-full.txt. */
const inline = (n: any): string => {
  if (n?.type === 'text') {
    let t = n.text ?? ''
    if (n.format & 1) t = `**${t}**`
    if (n.format & 2) t = `*${t}*`
    if (n.format & 16) t = `\`${t}\``
    return t
  }
  if (n?.type === 'link' || n?.type === 'autolink') return `[${(n.children ?? []).map(inline).join('')}](${n.fields?.url ?? n.url ?? ''})`
  if (n?.type === 'linebreak') return '\n'
  return (n?.children ?? []).map(inline).join('')
}

const block = (n: any): string => {
  switch (n?.type) {
    case 'heading':
      return `${'#'.repeat(Number(String(n.tag).slice(1)) || 2)} ${inline(n)}`
    case 'list':
      return (n.children ?? [])
        .map((li: any, i: number) => `${n.listType === 'number' ? `${i + 1}.` : '-'} ${inline(li)}`)
        .join('\n')
    case 'quote':
      return `> ${inline(n)}`
    case 'upload':
      return n.value?.url ? `![${n.value.alt ?? ''}](${n.value.url})` : ''
    case 'horizontalrule':
      return '---'
    default:
      return inline(n)
  }
}

export const lexicalToMarkdown = (data: unknown): string => {
  const root = (data as any)?.root
  if (!root?.children) return ''
  return root.children.map(block).filter(Boolean).join('\n\n')
}
