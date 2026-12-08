import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { type JSXConvertersFunction, RichText } from '@payloadcms/richtext-lexical/react'
import React from 'react'

import { slugify } from '@/fields/slug'

/* eslint-disable @typescript-eslint/no-explicit-any */
const textOf = (node: any): string =>
  typeof node?.text === 'string' ? node.text : Array.isArray(node?.children) ? node.children.map(textOf).join('') : ''

/** H2/H3 get stable ids so the table of contents can link to them. */
const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  heading: ({ node, nodesToJSX }) => {
    const Tag = node.tag as 'h2' | 'h3' | 'h4'
    const id = slugify(textOf(node))
    return <Tag id={id || undefined}>{nodesToJSX({ nodes: node.children })}</Tag>
  },
})

export function Rich({ data, className = 'prose' }: { data: unknown; className?: string }) {
  if (!data || typeof data !== 'object' || !('root' in (data as object))) return null
  return <RichText data={data as SerializedEditorState} converters={converters} className={className} />
}

export function headingsOf(data: unknown): { id: string; text: string; level: 2 | 3 }[] {
  const root = (data as any)?.root
  if (!root?.children) return []
  return root.children
    .filter((n: any) => n.type === 'heading' && (n.tag === 'h2' || n.tag === 'h3'))
    .map((n: any) => ({ id: slugify(textOf(n)), text: textOf(n), level: n.tag === 'h2' ? 2 : 3 }))
    .filter((h: { id: string }) => h.id)
}
