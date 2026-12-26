'use client'

import { useEffect, useState } from 'react'

import type { Locale } from '@/lib/i18n'

const KEY = 'cookie-consent'
/** Ads have their own answer: a yes given for analytics alone does not count for ads. */
const ADS_KEY = 'ads-consent'
const OPEN_EVENT = 'open-cookie-consent'

const T = {
  es: {
    text: 'Uso Google Analytics para saber qué páginas se leen y mejorar el sitio. Estas cookies solo se activan si las aceptas.',
    textAds: 'Uso Google Analytics para saber qué páginas se leen y Google AdSense para mostrar anuncios en el blog, que pueden ser personalizados. Estas cookies solo se activan si las aceptas.',
    more: 'Política de cookies',
    accept: 'Aceptar',
    reject: 'Rechazar',
    settings: 'Preferencias de cookies',
  },
  en: {
    text: 'I use Google Analytics to see which pages get read and improve the site. These cookies are only set if you accept them.',
    textAds: 'I use Google Analytics to see which pages get read and Google AdSense to show ads on the blog, which may be personalised. These cookies are only set if you accept them.',
    more: 'Cookie Policy',
    accept: 'Accept',
    reject: 'Reject',
    settings: 'Cookie settings',
  },
  fr: {
    text: 'J’utilise Google Analytics pour savoir quelles pages sont lues et améliorer le site. Ces cookies ne sont activés que si vous les acceptez.',
    textAds: 'J’utilise Google Analytics pour savoir quelles pages sont lues et Google AdSense pour afficher des annonces sur le blog, qui peuvent être personnalisées. Ces cookies ne sont activés que si vous les acceptez.',
    more: 'Politique de cookies',
    accept: 'Accepter',
    reject: 'Refuser',
    settings: 'Préférences de cookies',
  },
}

/**
 * Loads Google Tag Manager, which holds the Google Analytics 4 tags. Only after consent, and only on the live domain
 * (the dev site runs the same build). Tells Google's tags what was accepted (Consent Mode v2, needed in Europe and the UK).
 */
function loadTags(gtmId: string, host: string, adsGranted: boolean) {
  if (location.hostname !== host || (window as { __ga?: boolean }).__ga) return
  ;(window as { __ga?: boolean }).__ga = true
  const w = window as unknown as { dataLayer: unknown[]; gtag: (...a: unknown[]) => void }
  w.dataLayer = w.dataLayer || []
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer.push(arguments)
  }
  const adState = adsGranted ? 'granted' : 'denied'
  w.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: adState, ad_user_data: adState, ad_personalization: adState })
  w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtm.js?id=${gtmId}`
  document.head.appendChild(s)
}

/** Removes the Google Analytics and ad cookies after a visitor withdraws consent. */
function clearAnalyticsCookies() {
  const domains = ['', location.hostname, `.${location.hostname}`]
  for (const c of document.cookie.split(';')) {
    const name = c.split('=')[0]?.trim()
    if (!name || !/^(_ga|__gads|__gpi|__eoi)/.test(name)) continue
    for (const d of domains)
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ''}`
  }
}

export function CookieConsent({ locale, gtmId, host, policyHref, ads }: { locale: Locale; gtmId: string; host: string; policyHref: string; ads: boolean }) {
  const t = T[locale]
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let choice: string | null = null
    let adsChoice: string | null = null
    try {
      choice = localStorage.getItem(KEY)
      adsChoice = localStorage.getItem(ADS_KEY)
    } catch {}
    if (choice === 'granted') loadTags(gtmId, host, ads && adsChoice === 'granted')
    // Someone who refused everything is not asked again when ads are added.
    if (choice !== 'denied' && (!choice || (ads && !adsChoice))) setOpen(true)
    const reopen = () => setOpen(true)
    window.addEventListener(OPEN_EVENT, reopen)
    return () => window.removeEventListener(OPEN_EVENT, reopen)
  }, [gtmId, host, ads])

  const decide = (granted: boolean) => {
    try {
      localStorage.setItem(KEY, granted ? 'granted' : 'denied')
      if (ads) localStorage.setItem(ADS_KEY, granted ? 'granted' : 'denied')
    } catch {}
    setOpen(false)
    const root = document.documentElement
    const hadAds = root.dataset.ads === 'on'
    if (granted && ads) {
      root.dataset.ads = 'on'
      window.dispatchEvent(new Event('ads-allowed'))
    } else delete root.dataset.ads
    if (granted) {
      // Tags already running: only the ad answer can have changed.
      if ((window as { __ga?: boolean }).__ga) {
        const state = ads ? 'granted' : 'denied'
        ;(window as unknown as { gtag: (...a: unknown[]) => void }).gtag('consent', 'update', { ad_storage: state, ad_user_data: state, ad_personalization: state })
      } else loadTags(gtmId, host, ads)
    }
    else if ((window as { __ga?: boolean }).__ga || hadAds) {
      clearAnalyticsCookies()
      location.reload()
    } else clearAnalyticsCookies()
  }

  if (!open) return null
  return (
    <div className="consent" role="dialog" aria-live="polite" aria-label={t.settings}>
      <p>
        {ads ? t.textAds : t.text} <a href={policyHref}>{t.more}</a>
      </p>
      <div className="consent__actions">
        <button type="button" className="btn btn--small" onClick={() => decide(false)}>
          {t.reject}
        </button>
        <button type="button" className="btn btn--small btn--primary" onClick={() => decide(true)}>
          {t.accept}
        </button>
      </div>
    </div>
  )
}

/** Footer link that reopens the banner so a visitor can change their choice. */
export function CookieSettingsButton({ locale }: { locale: Locale }) {
  return (
    <button type="button" className="linklike" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      {T[locale].settings}
    </button>
  )
}
