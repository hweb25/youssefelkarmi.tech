import type { Metadata, Viewport } from 'next'
import { Manrope } from 'next/font/google'
import { notFound } from 'next/navigation'
import Script from 'next/script'
import React from 'react'

import { AskMe } from '@/components/AskMe'
import { Footer, Header } from '@/components/Chrome'
import { JsonLd } from '@/components/ui'
import { getSettings } from '@/lib/data'
import { isLocale, siteUrl } from '@/lib/i18n'
import { graph, personSchema, websiteSchema } from '@/lib/jsonld'

import '../styles.css'
import '../portrait.css'
import '../uber.css'

// One variable family for everything: fewer bytes, one preload.
const body = Manrope({ subsets: ['latin'], variable: '--font-body', display: 'optional' })

const GA_ID = 'G-ZQ3518C1W1'
const GA_HOST = 'youssefelkarmi.tech'

export const revalidate = 3600
export const dynamicParams = true
export function generateStaticParams() {
  return [] // rendered on first request, then cached (ISR); the database is not available at build time
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#000000' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const s = await getSettings(locale)
  return {
    metadataBase: new URL(siteUrl),
    title: { default: `${s.siteName}${s.tagline ? ` | ${s.tagline}` : ''}`.slice(0, 70), template: `%s` },
    description: s.defaultDescription ?? undefined,
    applicationName: s.siteName,
    authors: [{ name: s.personName ?? s.siteName }],
    creator: s.personName ?? undefined,
    verification: {
      google: s.googleSiteVerification || undefined,
      other: s.bingSiteVerification ? { 'msvalidate.01': s.bingSiteVerification } : undefined,
    },
    alternates: { types: { 'application/rss+xml': `${siteUrl}/feed/${locale}` } },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '48x48' },
        { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
        { url: '/icon.svg', type: 'image/svg+xml' },
      ],
      apple: { url: '/apple-touch-icon.png', sizes: '180x180' },
    },
  }
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const s = await getSettings(locale)

  return (
    <html lang={locale === 'es' ? 'es-MX' : 'en'} className={body.variable} suppressHydrationWarning>
      <head>
        {/* Apply the visitor's saved light/dark choice before first paint (no flash). */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}",
          }}
        />
      </head>
      <body>
        <Header locale={locale} />
        <main id="main">{children}</main>
        <Footer locale={locale} />
        {/* The chat only shows once an API key is configured on the server. */}
        {process.env.ANTHROPIC_API_KEY ? <AskMe locale={locale} /> : null}
        <JsonLd data={graph(personSchema(s), websiteSchema(s, locale))} />
        {/* Google Analytics 4: loads after the page is idle, and only on the live domain
            (the password-protected dev site runs the same build and must not be counted). */}
        <Script id="ga4" strategy="lazyOnload">
          {`(function(){if(location.hostname!=='${GA_HOST}')return;window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');var g=document.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';document.head.appendChild(g)})()`}
        </Script>
        {s.plausibleDomain ? (
          <Script defer data-domain={s.plausibleDomain} src="https://plausible.io/js/script.js" strategy="lazyOnload" />
        ) : null}
      </body>
    </html>
  )
}
