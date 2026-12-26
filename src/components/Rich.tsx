import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { type JSXConvertersFunction, RichText } from '@payloadcms/richtext-lexical/react'
import Image from 'next/image'
import React from 'react'

import { slugify } from '@/fields/slug'
import type { Locale } from '@/lib/i18n'
import { resolve } from '@/seed/richtext'

import { YouTube } from './YouTube'

/* eslint-disable @typescript-eslint/no-explicit-any */
const textOf = (node: any): string =>
  typeof node?.text === 'string' ? node.text : Array.isArray(node?.children) ? node.children.map(textOf).join('') : ''

const linkProps = (url: string, newTab?: boolean) => {
  const aff = url.startsWith('/go/')
  return {
    href: url,
    rel: aff ? 'sponsored nofollow noopener' : newTab ? 'noopener noreferrer' : undefined,
    target: aff || newTab ? '_blank' : undefined,
  }
}

/** Table cells and callouts hold plain strings: render their "[label](target)" links and "**bold**". */
function Inline({ text, locale }: { text?: string; locale: Locale }) {
  return (text ?? '').split(/(\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*)/).map((part, i) => {
    if (part.length > 4 && part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
    const m = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/)
    if (!m) return part
    if (!/^(aff:|blog:|service:|\/(?!\/)|https:\/\/)/.test(m[2])) return m[1]
    try {
      return (
        <a key={i} {...linkProps(resolve(m[2], locale))}>
          {m[1]}
        </a>
      )
    } catch {
      return m[1] // unknown service slug: keep the words, drop the link
    }
  })
}

/** H2/H3 get stable ids so the table of contents can link to them. */
const converters =
  (locale: Locale): JSXConvertersFunction =>
  ({ defaultConverters }) => ({
  ...defaultConverters,
  // Affiliate links (/go/<key>) are marked sponsored and open in a new tab; other links keep the defaults.
  link: ({ node, nodesToJSX }: any) => {
    return (
      <a {...linkProps(node.fields?.url ?? '', node.fields?.newTab)}>
        {nodesToJSX({ nodes: node.children })}
      </a>
    )
  },
  heading: ({ node, nodesToJSX }) => {
    const Tag = node.tag as 'h2' | 'h3' | 'h4'
    const id = slugify(textOf(node))
    return <Tag id={id || undefined}>{nodesToJSX({ nodes: node.children })}</Tag>
  },
  blocks: {
    figure: ({ node }: any) => {
      const f = node.fields
      return (
        <figure className="rx-figure">
          {String(f.src).startsWith('/blog/') ? (
            <Image src={f.src} alt={f.alt ?? ''} width={1200} height={675} sizes="(max-width: 800px) 92vw, 760px" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element -- a photo added in the dashboard from another address
            <img src={f.src} alt={f.alt ?? ''} loading="lazy" decoding="async" width={1200} height={675} />
          )}
          {f.caption ? <figcaption>{f.caption}</figcaption> : null}
        </figure>
      )
    },
    table: ({ node }: any) => {
      const f = node.fields
      const head: string[] = Array.isArray(f.head) ? f.head : []
      const rows: string[][] = Array.isArray(f.rows) ? f.rows : []
      return (
        <figure className="rx-table">
          {f.caption ? <figcaption>{f.caption}</figcaption> : null}
          <div className="rx-table__scroll" role="region" tabIndex={0} aria-label={f.caption || head.join(', ') || 'Tabla'}>
            <table>
              <thead>
                <tr>
                  {head.map((h, i) => (
                    <th key={i} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i}>
                    {r.map((c, j) =>
                      j === 0 ? (
                        <th key={j} scope="row">
                          <Inline text={c} locale={locale} />
                        </th>
                      ) : (
                        <td key={j} className={c === '✓' ? 'yes' : c === '✗' ? 'no' : undefined}>
                          <Inline text={c} locale={locale} />
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </figure>
      )
    },
    callout: ({ node }: any) => {
      const f = node.fields
      return (
        <aside className={`rx-callout rx-callout--${f.tone ?? 'tip'}`}>
          <span className="rx-callout__icon" aria-hidden="true">
            {f.tone === 'warning' ? '!' : f.tone === 'example' ? '→' : '✦'}
          </span>
          <div>
            {f.title ? <p className="rx-callout__title">{f.title}</p> : null}
            <p>
              <Inline text={f.text} locale={locale} />
            </p>
          </div>
        </aside>
      )
    },
    video: ({ node }: any) => {
      const f = node.fields
      if (!/^[A-Za-z0-9_-]{11}$/.test(f.youtubeId ?? '')) return null
      return <YouTube id={f.youtubeId} title={f.title ?? ''} caption={f.caption} />
    },
    stats: ({ node }: any) => {
      const items: { value: string; label: string }[] = Array.isArray(node.fields.items) ? node.fields.items : []
      return (
        <div className="rx-stats">
          {items.map((it, i) => (
            <div key={i}>
              <strong>{it.value}</strong>
              <span>{it.label}</span>
            </div>
          ))}
        </div>
      )
    },
  },
})

export function Rich({ data, locale, className = 'prose' }: { data: unknown; locale: Locale; className?: string }) {
  if (!data || typeof data !== 'object' || !('root' in (data as object))) return null
  return <RichText data={data as SerializedEditorState} converters={converters(locale)} className={className} />
}

export function headingsOf(data: unknown): { id: string; text: string; level: 2 | 3 }[] {
  const root = (data as any)?.root
  if (!root?.children) return []
  return root.children
    .filter((n: any) => n.type === 'heading' && (n.tag === 'h2' || n.tag === 'h3'))
    .map((n: any) => ({ id: slugify(textOf(n)), text: textOf(n), level: n.tag === 'h2' ? 2 : 3 }))
    .filter((h: { id: string }) => h.id)
}

/** YouTube blocks in a body, for the VideoObject schema. */
export function videosOf(data: unknown): { youtubeId: string; title: string; uploadDate?: string; caption?: string }[] {
  const root = (data as any)?.root
  if (!root?.children) return []
  return root.children
    .filter((n: any) => n.type === 'block' && n.fields?.blockType === 'video' && /^[A-Za-z0-9_-]{11}$/.test(n.fields.youtubeId ?? ''))
    .map((n: any) => n.fields)
}
