import type { Metadata, Viewport } from 'next'
import { Manrope } from 'next/font/google'
import { notFound } from 'next/navigation'
import Script from 'next/script'
import React from 'react'

import { AskMe } from '@/components/AskMe'
import { CookieConsent } from '@/components/CookieConsent'
import { Footer, Header } from '@/components/Chrome'
import { Tracker } from '@/components/Tracker'
import { JsonLd } from '@/components/ui'
import { adsClient, parseClient } from '@/lib/ads'
import { getSettings } from '@/lib/data'
import { href, isLocale, langTag, siteUrl } from '@/lib/i18n'
import { graph, personSchema, websiteSchema } from '@/lib/jsonld'

import '../styles.css'
import '../portrait.css'
import '../uber.css'
import '../motion.css'

// One variable family for everything: fewer bytes, one preload.
const body = Manrope({ subsets: ['latin'], variable: '--font-body', display: 'optional' })

/** Tag Manager container "Yousseftech". Its tags send to Google Analytics 4 property G-ZQ3518C1W1. */
const GTM_ID = 'GTM-KLBC8JQD'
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
  const ads = adsClient(s)

  return (
    <html lang={langTag[locale]} className={body.variable} suppressHydrationWarning>
      <head>
        {/* Apply the visitor's saved light/dark choice before first paint (no flash). */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}",
          }}
        />
        {/* Lets Google confirm the site for AdSense, even before ads are switched on. */}
        {parseClient(s.ads?.client) ? <meta name="google-adsense-account" content={parseClient(s.ads?.client)!} /> : null}
        {/* Reserve the ad space before first paint for visitors who already accepted ads. */}
        {ads ? <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('ads-consent')==='granted')document.documentElement.dataset.ads='on'}catch(e){}" }} /> : null}
      </head>
      <body>
        <Header locale={locale} />
        <main id="main">{children}</main>
        <Footer locale={locale} />
        {/* The chat only shows once an API key is configured on the server. */}
        {process.env.ANTHROPIC_API_KEY ? <AskMe locale={locale} /> : null}
        <JsonLd data={graph(personSchema(s), websiteSchema(s, locale))} />
        {/* Google Tag Manager (with Analytics) loads only after the visitor accepts cookies, and only on the live domain. */}
        <CookieConsent locale={locale} gtmId={GTM_ID} host={GA_HOST} policyHref={href(locale, '/politica-de-cookies')} ads={!!ads} />
        <Tracker />
        {s.plausibleDomain ? (
          <Script defer data-domain={s.plausibleDomain} src="https://plausible.io/js/script.js" strategy="lazyOnload" />
        ) : null}
      </body>
    </html>
  )
}
