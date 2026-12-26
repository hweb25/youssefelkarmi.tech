import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

import { SERVICE_PAGES } from './src/lib/service-pages'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

/** Spanish URL segments → internal (English) route folders. Keep in sync with src/lib/i18n.ts. */
const esSegments: Record<string, string> = {
  'sobre-mi': 'about',
  experiencia: 'experience',
  portafolio: 'portfolio',
  servicios: 'services',
  contacto: 'contact',
  tienda: 'shop',
  buscar: 'search',
}

/** Internal (English) route folders → French URL segments. Keep in sync with src/lib/i18n.ts. */
const frSegments: Record<string, string> = {
  about: 'a-propos',
  experience: 'parcours',
  shop: 'boutique',
  search: 'recherche',
}

/**
 * Service URLs that mix one language's prefix with another language's slug (the language switcher used to
 * print them, so search engines know them): each goes to the page in the prefix's language.
 */
const mixedServiceUrls = (['es', 'en', 'fr'] as const).flatMap((l) => {
  const base = `/${l}/${l === 'es' ? 'servicios' : 'services'}`
  const others = (slug: Record<string, string>) => [...new Set(Object.values(slug))].filter((x) => x !== slug[l]).join('|')
  const all = (slug: Record<string, string>) => [...new Set(Object.values(slug))].join('|')
  return SERVICE_PAGES.flatMap((s) => [
    { source: `${base}/:p(${others(s.slug)})`, destination: `${base}/${s.slug[l]}`, permanent: true },
    ...s.subs.flatMap((x) => [
      { source: `${base}/:p(${others(s.slug)})/:s(${all(x.slug)})`, destination: `${base}/${s.slug[l]}/${x.slug[l]}`, permanent: true },
      { source: `${base}/${s.slug[l]}/:s(${others(x.slug)})`, destination: `${base}/${s.slug[l]}/${x.slug[l]}`, permanent: true },
    ]),
  ])
})

const securityHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
]

/** Google AdSense. In every page's policy because a visitor can move from any page to the blog without a reload. */
const ADS =
  'https://*.googlesyndication.com https://*.doubleclick.net https://*.googleadservices.com https://*.adtrafficquality.google https://fundingchoicesmessages.google.com https://www.google.com'

const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://plausible.io https://challenges.cloudflare.com https://www.googletagmanager.com " + ADS,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://plausible.io https://challenges.cloudflare.com https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com " + ADS,
  'frame-src https://challenges.cloudflare.com https://cal.com https://app.cal.com https://www.youtube-nocookie.com https://player.vimeo.com ' + ADS,
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ')

const nextConfig: NextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  compress: false, // Nginx compresses responses
  // Inline the (small) site stylesheet into each page so first paint never waits on a CSS request.
  experimental: { inlineCss: true },
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [400, 640, 828, 1080, 1280, 1600],
    imageSizes: [72, 120, 260, 400],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    localPatterns: [{ pathname: '/api/media/file/**' }, { pathname: '/portfolio/**' }, { pathname: '/blog/**' }, { pathname: '/art/**' }, { pathname: '/shop/**' }],
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/:locale(es|en|fr)/blog/:slug.md', destination: '/md/:locale/:slug' },
        { source: '/es/blog/categoria/:slug', destination: '/es/blog/category/:slug' },
        { source: '/es/servicios/:path+', destination: '/es/services/:path+' },
        ...Object.entries(esSegments).map(([es, en]) => ({ source: `/es/${es}`, destination: `/es/${en}` })),
        { source: '/fr/blog/categorie/:slug', destination: '/fr/blog/category/:slug' },
        ...Object.entries(frSegments).map(([en, fr]) => ({ source: `/fr/${fr}`, destination: `/fr/${en}` })),
      ],
      afterFiles: [],
      fallback: [],
    }
  },
  async redirects() {
    // Internal English folder names under /es redirect to the Spanish URL (one canonical URL per page).
    return [
      ...mixedServiceUrls,
      ...Object.entries(esSegments).map(([es, en]) => ({ source: `/es/${en}`, destination: `/es/${es}`, permanent: true })),
      { source: '/es/blog/category/:slug', destination: '/es/blog/categoria/:slug', permanent: true },
      { source: '/es/services/:path+', destination: '/es/servicios/:path+', permanent: true },
      ...Object.entries(frSegments).map(([en, fr]) => ({ source: `/fr/${en}`, destination: `/fr/${fr}`, permanent: true })),
      { source: '/fr/blog/category/:slug', destination: '/fr/blog/categorie/:slug', permanent: true },
    ]
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      // Photos in /public change rarely; without this browsers ask again for each one on every visit.
      { source: '/:dir(blog|art|portfolio|shop|covers|logos)/:file*.:ext(jpg|png|webp|svg)', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=2592000' }] },
      { source: '/:locale(es|en|fr)/:path*', headers: [{ key: 'Content-Security-Policy', value: csp }] },
      { source: '/:locale(es|en|fr)', headers: [{ key: 'Content-Security-Policy', value: csp }] },
      ...(process.env.NOINDEX === 'true' ? [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }] : []),
    ]
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }
    return webpackConfig
  },
  turbopack: { root: path.resolve(dirname) },
}

const config = withPayload(nextConfig, { devBundleServerPackages: false })

/**
 * Payload asks every visitor's browser for its colour scheme with Critical-CH, which makes the browser load the
 * page a second time on a first visit. Only the admin panel uses it, so only /admin sends it.
 */
const allHeaders = config.headers
config.headers = async () =>
  ((await allHeaders?.()) ?? []).map((h) => (h.headers.some((x) => x.key === 'Critical-CH') ? { ...h, source: '/admin/:path*' } : h))

export default config
