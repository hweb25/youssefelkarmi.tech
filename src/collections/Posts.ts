import type { CollectionBeforeChangeHook, CollectionConfig, Where } from 'payload'

import { hasRole, isLoggedIn, isStaffField, publishedOrStaff } from '../access'
import { slugField } from '../fields/slug'
import { pingIndexNow } from '../hooks/indexnow'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'

/** Collects plain text from a Lexical rich-text value. */
export const lexicalToText = (node: unknown): string => {
  if (!node || typeof node !== 'object') return ''
  const n = node as { text?: string; children?: unknown[]; root?: unknown }
  if (n.root) return lexicalToText(n.root)
  let out = typeof n.text === 'string' ? n.text : ''
  if (Array.isArray(n.children)) out += ' ' + n.children.map(lexicalToText).join(' ')
  // Custom blocks (tables, callouts, figures) keep their text in fields, not in text nodes.
  const f = (node as { fields?: unknown }).fields
  if (f && typeof f === 'object') out += ' ' + JSON.stringify(f).replace(/"[a-zA-Z]+":/g, ' ').replace(/[{}\[\]",]/g, ' ')
  return out
}

export const countWords = (content: unknown) => lexicalToText(content).split(/\s+/).filter(Boolean).length

const setReadingTime: CollectionBeforeChangeHook = ({ data }) => {
  if (data?.content) {
    const words = lexicalToText(data.content).split(/\s+/).filter(Boolean).length
    data.readingTime = Math.max(1, Math.round(words / 220))
  }
  return data
}

const setPublishedAt: CollectionBeforeChangeHook = ({ data }) => {
  if (data?._status === 'published' && !data.publishedAt) data.publishedAt = new Date().toISOString()
  return data
}

/** Non-staff authors always submit for review: they cannot publish themselves. */
const forceReviewForMembers: CollectionBeforeChangeHook = ({ req, data, operation }) => {
  if (hasRole(req.user, 'owner', 'editor')) return data
  if (operation === 'create' && req.user) data.author = req.user.id
  data.source = 'community'
  if (data._status === 'published') {
    data._status = 'draft'
    data.reviewStatus = 'pending'
  }
  return data
}

export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'categories', 'source', 'reviewStatus', '_status', 'publishedAt'],
    group: 'Blog',
    preview: (doc) => `/es/blog/${doc?.slug ?? ''}`,
  },
  versions: {
    drafts: { autosave: { interval: 2000 }, schedulePublish: true },
    maxPerDoc: 30,
  },
  access: {
    read: publishedOrStaff,
    create: isLoggedIn,
    // Staff edit anything; members only their own unpublished drafts.
    update: ({ req }) => {
      if (hasRole(req.user, 'owner', 'editor')) return true
      if (!req.user) return false
      const own: Where = { and: [{ author: { equals: req.user.id } }, { _status: { equals: 'draft' } }] }
      return own
    },
    delete: ({ req }) => hasRole(req.user, 'owner', 'editor'),
  },
  hooks: {
    beforeChange: [forceReviewForMembers, setReadingTime, setPublishedAt],
    afterChange: [revalidateAfterChange, pingIndexNow],
    afterDelete: [revalidateAfterDelete],
  },
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    {
      name: 'excerpt',
      type: 'textarea',
      localized: true,
      admin: { description: 'Answer-first summary (40–60 words). Shown at the top of the post and in lists.' },
    },
    { name: 'heroImage', type: 'upload', relationTo: 'media' },
    { name: 'content', type: 'richText', localized: true, required: true },
    {
      name: 'keyTakeaways',
      type: 'array',
      localized: true,
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    {
      name: 'faq',
      label: 'FAQ',
      type: 'array',
      localized: true,
      admin: { description: 'Rendered on the page and as FAQPage structured data.' },
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'textarea', required: true },
      ],
    },
    {
      name: 'sources',
      type: 'array',
      admin: { description: 'Sources for every statistic or claim.' },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
      ],
    },
    {
      name: 'relatedPosts',
      type: 'relationship',
      relationTo: 'posts',
      hasMany: true,
      filterOptions: ({ id }) => ({ id: { not_equals: id } }),
    },
    // Sidebar
    slugField(),
    { name: 'publishedAt', type: 'date', admin: { position: 'sidebar', date: { pickerAppearance: 'dayAndTime' } } },
    { name: 'author', type: 'relationship', relationTo: 'users', admin: { position: 'sidebar' } },
    { name: 'categories', type: 'relationship', relationTo: 'categories', hasMany: true, admin: { position: 'sidebar' } },
    { name: 'tags', type: 'relationship', relationTo: 'tags', hasMany: true, admin: { position: 'sidebar' } },
    {
      name: 'source',
      type: 'select',
      defaultValue: 'owner',
      options: [
        { label: 'Youssef', value: 'owner' },
        { label: 'Community', value: 'community' },
        { label: 'AI Autopilot', value: 'autopilot' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'reviewStatus',
      access: { read: isStaffField },
      type: 'select',
      options: [
        { label: 'Pending review', value: 'pending' },
        { label: 'Changes requested', value: 'changes' },
        { label: 'Approved', value: 'approved' },
        { label: 'Rejected', value: 'rejected' },
      ],
      admin: { position: 'sidebar', description: 'Community and AI posts' },
    },
    { name: 'reviewNotes', type: 'textarea', access: { read: isStaffField }, admin: { position: 'sidebar' } },
    {
      name: 'aiAssisted',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Shows the AI-assistance disclosure on the post.' },
    },
    { name: 'focusKeyword', type: 'text', localized: true, admin: { position: 'sidebar' } },
    { name: 'readingTime', type: 'number', admin: { position: 'sidebar', readOnly: true } },
  ],
}
