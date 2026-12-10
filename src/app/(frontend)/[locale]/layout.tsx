import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Schibsted_Grotesk } from 'next/font/google'
import { notFound } from 'next/navigation'
import Script from 'next/script'
import React from 'react'

import { Footer, Header } from '@/components/Chrome'
import { JsonLd } from '@/components/ui'
import { getSettings } from '@/lib/data'
import { isLocale, siteUrl } from '@/lib/i18n'
import { graph, personSchema, websiteSchema } from '@/lib/jsonld'

import '../styles.css'

const display = Bricolage_Grotesque({ subsets: ['latin'], weight: '800', variable: '--font-display', display: 'swap' })
const body = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-body', display: 'swap' })

export const revalidate = 3600
export const dynamicParams = true
export function generateStaticParams() {
  return [] // rendered on first request, then cached (ISR); the database is not available at build time
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F3F1EE' },
    { media: '(prefers-color-scheme: dark)', color: '#17121A' },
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
    icons: { icon: '/icon.svg' },
  }
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const s = await getSettings(locale)

  return (
    <html lang={locale === 'es' ? 'es-MX' : 'en'} className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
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
        <JsonLd data={graph(personSchema(s), websiteSchema(s, locale))} />
        {s.plausibleDomain ? (
          <Script defer data-domain={s.plausibleDomain} src="https://plausible.io/js/script.js" strategy="lazyOnload" />
        ) : null}
      </body>
    </html>
  )
}
