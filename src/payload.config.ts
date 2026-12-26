import { postgresAdapter } from '@payloadcms/db-postgres'
import { resendAdapter } from '@payloadcms/email-resend'
import { redirectsPlugin } from '@payloadcms/plugin-redirects'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { BlocksFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { RICH_BLOCKS } from './blocks/rich'
import { isStaff } from './access'
import { Leads, LeadMagnets, Subscribers } from './collections/Audience'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { CaseStudies, ExperienceItems, Services, Testimonials } from './collections/Portfolio'
import { Posts } from './collections/Posts'
import { Categories, Tags } from './collections/Taxonomies'
import { Users } from './collections/Users'
import { AboutPage, HomePage, Navigation, SiteSettings } from './globals'
import { EmailSettings } from './globals/EmailSettings'
import { siteEmailAdapter } from './lib/mail'
import { migrations } from './migrations'
import { seed } from './seed'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const serverURL = process.env.NEXT_PUBLIC_SERVER_URL || ''

export default buildConfig({
  serverURL,
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: ' · Youssef El Karmi' },
    livePreview: {
      collections: ['posts', 'pages'],
      url: ({ data, collectionConfig, locale }) =>
        `${serverURL}/${locale?.code ?? 'es'}${collectionConfig?.slug === 'posts' ? '/blog' : ''}/${data?.slug ?? ''}`,
    },
  },
  localization: {
    locales: [
      { label: 'Español', code: 'es' },
      { label: 'English', code: 'en' },
      { label: 'Français', code: 'fr' },
    ],
    defaultLocale: 'es',
    fallback: true,
  },
  collections: [
    Posts,
    Categories,
    Tags,
    Pages,
    Media,
    ExperienceItems,
    CaseStudies,
    Testimonials,
    Services,
    Leads,
    Subscribers,
    LeadMagnets,
    Users,
  ],
  globals: [SiteSettings, EmailSettings, Navigation, HomePage, AboutPage],
  editor: lexicalEditor({ features: ({ defaultFeatures }) => [...defaultFeatures, BlocksFeature({ blocks: RICH_BLOCKS })] }),
  graphQL: { disable: true }, // the site and the admin panel use the local and REST APIs
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '', max: 10 },
    // Apply pending migrations automatically when the production server starts
    prodMigrations: migrations,
  }),
  email: siteEmailAdapter(
    process.env.RESEND_API_KEY
      ? resendAdapter({
          apiKey: process.env.RESEND_API_KEY,
          defaultFromAddress: process.env.EMAIL_FROM || 'hola@youssefelkarmi.tech',
          defaultFromName: 'Youssef El Karmi',
        })
      : undefined,
  ),
  sharp,
  plugins: [
    seoPlugin({
      collections: ['posts', 'pages', 'services', 'case-studies'],
      globals: ['home-page', 'about-page'],
      uploadsCollection: 'media',
      tabbedUI: true,
      generateTitle: ({ doc }) => {
        const title = (doc as { title?: string; heroTitle?: string })?.title ?? (doc as { heroTitle?: string })?.heroTitle
        return title ? `${title} | Youssef El Karmi`.slice(0, 60) : 'Youssef El Karmi'
      },
      generateDescription: ({ doc }) => {
        const d = doc as { excerpt?: string; intro?: string; summary?: string; heroText?: string }
        return (d?.excerpt ?? d?.intro ?? d?.summary ?? d?.heroText ?? '').slice(0, 155)
      },
      generateURL: ({ doc, collectionSlug, locale }) =>
        `${serverURL}/${locale ?? 'es'}${collectionSlug === 'posts' ? '/blog' : ''}/${(doc as { slug?: string })?.slug ?? ''}`,
    }),
    redirectsPlugin({
      collections: ['posts', 'pages'],
      overrides: {
        admin: { group: 'Settings' },
        access: { read: () => true, create: isStaff, update: isStaff, delete: isStaff },
      },
    }),
  ],
  onInit: async (payload) => {
    await seed(payload)
  },
})
