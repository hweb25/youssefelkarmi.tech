'use client'

import { usePathname } from 'next/navigation'
import { useReportWebVitals } from 'next/web-vitals'
import { useEffect } from 'react'

import { type SiteEvent, track } from '@/lib/track'

/** What a click means, or null when it is ordinary navigation (GA4 already counts page views and outbound links). */
function describe(a: HTMLAnchorElement): SiteEvent | null {
  const raw = a.getAttribute('href') ?? ''
  const link_text = (a.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 80) || a.getAttribute('aria-label') || undefined
  if (raw.startsWith('mailto:')) return { name: 'contact_click', method: 'email' }
  if (raw.startsWith('tel:')) return { name: 'contact_click', method: 'phone' }
  const url = new URL(a.href, location.href)
  if (a.closest('.share')) return { name: 'share', method: url.hostname.replace(/^www\./, ''), content_name: location.pathname }
  if (/(^|\.)(wa\.me|whatsapp\.com)$/.test(url.hostname)) return { name: 'contact_click', method: 'whatsapp' }
  if (/(^|\.)cal\.com$/.test(url.hostname)) return { name: 'contact_click', method: 'calendar', link_text }
  if (url.pathname.startsWith('/go/')) return { name: 'affiliate_click', content_name: url.pathname.slice(4), link_text }
  if (url.searchParams.has('product')) return { name: 'product_inquiry', content_name: url.searchParams.get('product')?.slice(0, 80) }
  if (a.classList.contains('lang')) return { name: 'language_change', method: a.lang }
  if (a.classList.contains('btn')) return { name: 'cta_click', link_text, link_url: url.origin === location.origin ? url.pathname : url.origin + url.pathname }
  return null
}

const reportVital = (m: { name: string; value: number; rating?: string }) => {
  if (m.name === 'LCP' || m.name === 'INP' || m.name === 'CLS')
    track({ name: 'web_vitals', content_name: m.name, metric_value: m.name === 'CLS' ? Math.round(m.value * 1000) / 1000 : Math.round(m.value), metric_rating: m.rating })
}

/** Site-wide measurement: contact clicks, buttons, affiliate links, shares, articles really read, and real-user speed. */
export function Tracker() {
  const path = usePathname()
  useReportWebVitals(reportVital)

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href]')
      if (!(a instanceof HTMLAnchorElement)) return
      const ev = describe(a)
      if (ev) track(ev)
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  // Broken addresses, so they can be redirected.
  useEffect(() => {
    if (document.querySelector('.nf')) track({ name: 'page_not_found', content_name: location.pathname.slice(0, 100) })
  }, [path])

  // An article counts as read after 30 visible seconds and once the end of its text has been reached.
  useEffect(() => {
    const end = document.querySelector('.article-layout .share')
    if (!end) return
    let seconds = 0
    let reached = false
    let sent = false
    const check = () => {
      if (sent || !reached || seconds < 30) return
      sent = true
      clearInterval(timer)
      io.disconnect()
      track({ name: 'article_read', content_name: path.split('/').pop() })
    }
    const timer = setInterval(() => {
      if (document.visibilityState === 'visible') seconds++
      check()
    }, 1000)
    const io = new IntersectionObserver((entries) => {
      if (entries.some((x) => x.isIntersecting || x.boundingClientRect.top < 0)) reached = true
      check()
    })
    io.observe(end)
    return () => {
      clearInterval(timer)
      io.disconnect()
    }
  }, [path])

  return null
}
