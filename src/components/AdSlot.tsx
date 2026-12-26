'use client'

import { useEffect, useRef } from 'react'

import type { Locale } from '@/lib/i18n'

/** Set on <html> by the head script and the cookie banner once the visitor has accepted ads. */
export const adsAllowed = () => document.documentElement.dataset.ads === 'on'

export function loadAdsScript(client: string) {
  if (document.getElementById('adsense-js')) return
  const s = document.createElement('script')
  s.id = 'adsense-js'
  s.async = true
  s.crossOrigin = 'anonymous'
  s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`
  document.head.appendChild(s)
}

/** One AdSense unit. Its height is reserved in CSS, and it is requested only when the reader gets near it. */
export function AdUnit({ client, slot, variant, locale, host }: { client: string; slot: string; variant: 'article' | 'sidebar' | 'list'; locale: Locale; host: string }) {
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = box.current
    if (!el) return
    let io: IntersectionObserver | undefined
    const fill = () => {
      loadAdsScript(client)
      const ins = document.createElement('ins')
      ins.className = 'adsbygoogle'
      ins.dataset.adClient = client
      ins.dataset.adSlot = slot
      // The dev site and local builds only ever request test ads.
      if (location.hostname !== host) ins.dataset.adtest = 'on'
      el.replaceChildren(ins)
      const w = window as unknown as { adsbygoogle: unknown[] }
      try {
        ;(w.adsbygoogle = w.adsbygoogle || []).push({})
      } catch {}
    }
    const start = () => {
      if (io || !adsAllowed()) return
      io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return
          io?.disconnect()
          fill()
        },
        { rootMargin: '400px 0px' },
      )
      io.observe(el)
    }
    start()
    window.addEventListener('ads-allowed', start)
    return () => {
      window.removeEventListener('ads-allowed', start)
      io?.disconnect()
      el.replaceChildren()
    }
  }, [client, slot, host])

  const label = { es: 'Publicidad', en: 'Advertisement', fr: 'Publicité' }[locale]
  return (
    <aside className={`ad ad--${variant}`} aria-label={label}>
      <p className="ad__label">{label}</p>
      <div className="ad__box" ref={box} />
    </aside>
  )
}
