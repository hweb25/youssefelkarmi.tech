import type { Field, GlobalConfig } from 'payload'

import { anyone, isOwner, isStaff } from '../access'
import { parseClient, parseSlot } from '../lib/ads'
import { revalidateGlobal } from '../hooks/revalidate'

const linkFields: Field[] = [
  { name: 'label', type: 'text', required: true, localized: true },
  {
    name: 'href',
    type: 'text',
    required: true,
    admin: { description: 'Internal path without language (e.g. /blog) or full URL.' },
  },
]

/** Accepts the number alone or the whole AdSense snippet, and stores just the code. */
const adCode = (name: string, label: string, description: string, parse: (v: unknown) => string | null, hint: string): Field => ({
  name,
  label,
  type: 'textarea',
  admin: { description, rows: 2 },
  hooks: { beforeValidate: [({ value }) => (value ? (parse(value) ?? value) : value)] },
  validate: (v: unknown) => !v || !!parse(v) || hint,
})
const slotHint = 'Paste the ad unit number (digits only) or the full AdSense code that contains data-ad-slot.'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  admin: { group: 'Settings' },
  access: { read: anyone, update: isOwner },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Identity',
          fields: [
            { name: 'siteName', type: 'text', required: true, defaultValue: 'Youssef El Karmi' },
            { name: 'tagline', type: 'text', localized: true },
            { name: 'defaultDescription', type: 'textarea', localized: true },
            { name: 'logo', type: 'upload', relationTo: 'media' },
            { name: 'ogImage', type: 'upload', relationTo: 'media', admin: { description: 'Fallback 1200×630 share image.' } },
          ],
        },
        {
          label: 'Person (schema)',
          description: 'Used for the Person entity in structured data and the author box.',
          fields: [
            { name: 'personName', type: 'text', defaultValue: 'Youssef El Karmi' },
            { name: 'jobTitle', type: 'text', localized: true },
            { name: 'photo', type: 'upload', relationTo: 'media' },
            { name: 'shortBio', type: 'textarea', localized: true },
            { name: 'cv', type: 'upload', relationTo: 'media', localized: true, admin: { description: 'Downloadable CV (PDF).' } },
            {
              name: 'sameAs',
              type: 'array',
              admin: { description: 'Official profiles (LinkedIn first).' },
              fields: [
                { name: 'network', type: 'text', required: true },
                { name: 'url', type: 'text', required: true },
              ],
            },
          ],
        },
        {
          label: 'Contact & booking',
          fields: [
            { name: 'contactEmail', type: 'email' },
            { name: 'whatsapp', type: 'text', admin: { description: 'International format, e.g. 5215512345678' } },
            { name: 'bookingUrl', type: 'text', admin: { description: 'Cal.com link for consulting sessions.' } },
            { name: 'linkedinServicesUrl', type: 'text' },
          ],
        },
        {
          label: 'AI crawlers',
          description: 'Controls robots.txt for AI and answer-engine crawlers.',
          fields: [
            {
              name: 'aiCrawlers',
              type: 'group',
              fields: [
                'GPTBot',
                'OAI-SearchBot',
                'ChatGPT-User',
                'ClaudeBot',
                'Claude-SearchBot',
                'Claude-User',
                'PerplexityBot',
                'Google-Extended',
                'Applebot-Extended',
              ].map((bot) => ({
                name: bot.replace(/[^a-zA-Z]/g, ''),
                label: bot,
                type: 'checkbox' as const,
                defaultValue: true,
              })),
            },
          ],
        },
        {
          label: 'Ads',
          description:
            'Google AdSense, shown only on the blog: posts, the blog list and category pages. In AdSense create one "Display ad" per position and paste its code here. A position left empty shows nothing. Keep "Auto ads" off in AdSense, or Google may also place ads on other pages.',
          fields: [
            {
              name: 'ads',
              type: 'group',
              label: false,
              fields: [
                { name: 'enabled', type: 'checkbox', label: 'Show ads', defaultValue: false },
                adCode('client', 'AdSense publisher ID', 'Looks like ca-pub-1234567890123456. Also publishes /ads.txt.', parseClient, 'Paste an ID like ca-pub-1234567890123456 (16 digits).'),
                adCode('postTop', 'Post · near the start', 'Before the second section. Posts with 4 or more sections.', parseSlot, slotHint),
                adCode('postMiddle', 'Post · further down', 'Before the last section. Posts with 5 or more sections.', parseSlot, slotHint),
                adCode('postEnd', 'Post · after the text', 'After the article and its questions.', parseSlot, slotHint),
                adCode('postSidebar', 'Post · side column', 'Computers only, under the table of contents.', parseSlot, slotHint),
                adCode('listMiddle', 'Blog list and categories · between posts', 'After the seventh post card.', parseSlot, slotHint),
                adCode('listBottom', 'Blog list and categories · after the posts', 'Below the last post card.', parseSlot, slotHint),
              ],
            },
          ],
        },
        {
          label: 'Integrations',
          fields: [
            { name: 'googleSiteVerification', type: 'text' },
            { name: 'bingSiteVerification', type: 'text' },
            { name: 'plausibleDomain', type: 'text', admin: { description: 'Cookieless analytics; loads without consent.' } },
          ],
        },
      ],
    },
  ],
}

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  admin: { group: 'Settings' },
  access: { read: anyone, update: isStaff },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      name: 'header',
      type: 'array',
      maxRows: 8,
      fields: [
        ...linkFields,
        {
          name: 'children',
          type: 'array',
          admin: { description: 'Optional mega-menu entries.' },
          fields: [...linkFields, { name: 'description', type: 'text', localized: true }],
        },
      ],
    },
    { name: 'headerCta', type: 'group', fields: linkFields.map((f) => ({ ...f, required: false }) as Field) },
    {
      name: 'footerColumns',
      type: 'array',
      maxRows: 4,
      fields: [
        { name: 'title', type: 'text', required: true, localized: true },
        { name: 'links', type: 'array', fields: linkFields },
      ],
    },
  ],
}

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  admin: { group: 'Pages' },
  access: { read: anyone, update: isStaff },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    { name: 'eyebrow', type: 'text', localized: true },
    { name: 'heroTitle', type: 'text', required: true, localized: true },
    { name: 'heroText', type: 'textarea', localized: true },
    { name: 'heroImage', type: 'upload', relationTo: 'media' },
    { name: 'primaryCta', type: 'group', fields: linkFields.map((f) => ({ ...f, required: false }) as Field) },
    { name: 'secondaryCta', type: 'group', fields: linkFields.map((f) => ({ ...f, required: false }) as Field) },
    {
      name: 'proof',
      type: 'array',
      admin: { description: 'Proof bar: companies (only where permitted) or short facts.' },
      fields: [
        { name: 'label', type: 'text', required: true, localized: true },
        { name: 'logo', type: 'upload', relationTo: 'media' },
      ],
    },
    {
      name: 'pillars',
      type: 'array',
      maxRows: 6,
      fields: [
        { name: 'title', type: 'text', required: true, localized: true },
        { name: 'text', type: 'textarea', localized: true },
        { name: 'category', type: 'relationship', relationTo: 'categories' },
      ],
    },
    {
      name: 'leadMagnet',
      type: 'relationship',
      relationTo: 'lead-magnets',
      admin: { description: 'Featured free download on the home page.' },
    },
  ],
}

export const AboutPage: GlobalConfig = {
  slug: 'about-page',
  admin: { group: 'Pages' },
  access: { read: anyone, update: isStaff },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    { name: 'intro', type: 'textarea', localized: true },
    { name: 'story', type: 'richText', localized: true },
    { name: 'mission', type: 'textarea', localized: true },
    {
      name: 'values',
      type: 'array',
      localized: true,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea' },
      ],
    },
    { name: 'gallery', type: 'upload', relationTo: 'media', hasMany: true },
    {
      name: 'mentions',
      type: 'array',
      fields: [
        { name: 'outlet', type: 'text', required: true },
        { name: 'title', type: 'text', localized: true },
        { name: 'url', type: 'text' },
      ],
    },
    {
      name: 'skills',
      type: 'array',
      admin: { description: 'Shown on the Experience page.' },
      fields: [
        { name: 'group', type: 'text', required: true, localized: true },
        { name: 'items', type: 'text', required: true, admin: { description: 'Comma-separated' } },
      ],
    },
    {
      name: 'certifications',
      type: 'array',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'issuer', type: 'text' },
        { name: 'year', type: 'text' },
        { name: 'url', type: 'text' },
      ],
    },
  ],
}
