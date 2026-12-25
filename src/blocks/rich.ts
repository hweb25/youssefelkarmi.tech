import type { Block } from 'payload'

/** Blocks available inside article bodies (Lexical BlocksFeature). */
export const FigureBlock: Block = {
  slug: 'figure',
  labels: { singular: 'Image', plural: 'Images' },
  fields: [
    { name: 'src', type: 'text', required: true, admin: { description: 'Path under /public, e.g. /blog/foo.jpg' } },
    { name: 'alt', type: 'text', required: true },
    { name: 'caption', type: 'text' },
  ],
}

export const TableBlock: Block = {
  slug: 'table',
  labels: { singular: 'Table', plural: 'Tables' },
  fields: [
    { name: 'caption', type: 'text' },
    { name: 'head', type: 'json', required: true, admin: { description: 'Array of column titles' } },
    { name: 'rows', type: 'json', required: true, admin: { description: 'Array of rows, each an array of cells' } },
  ],
}

export const CalloutBlock: Block = {
  slug: 'callout',
  labels: { singular: 'Callout', plural: 'Callouts' },
  fields: [
    { name: 'tone', type: 'select', defaultValue: 'tip', options: ['tip', 'example', 'warning'] },
    { name: 'title', type: 'text' },
    { name: 'text', type: 'textarea', required: true },
  ],
}

export const StatsBlock: Block = {
  slug: 'stats',
  labels: { singular: 'Key figures', plural: 'Key figures' },
  fields: [{ name: 'items', type: 'json', required: true, admin: { description: 'Array of { value, label }' } }],
}

export const VideoBlock: Block = {
  slug: 'video',
  labels: { singular: 'YouTube video', plural: 'YouTube videos' },
  fields: [
    { name: 'youtubeId', type: 'text', required: true, admin: { description: 'The id after watch?v=, e.g. dQw4w9WgXcQ' } },
    { name: 'title', type: 'text', required: true },
    { name: 'uploadDate', type: 'text', admin: { description: 'YYYY-MM-DD, for the VideoObject schema' } },
    { name: 'caption', type: 'text' },
  ],
}

export const RICH_BLOCKS = [FigureBlock, TableBlock, CalloutBlock, StatsBlock, VideoBlock]
