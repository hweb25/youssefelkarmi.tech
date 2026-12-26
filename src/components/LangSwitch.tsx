'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import { langTag, type Locale, locales, segmentsFor } from '@/lib/i18n'

const NAMES: Record<Locale, { short: string; name: string }> = {
  es: { short: 'ES', name: 'Español' },
  en: { short: 'EN', name: 'English' },
  fr: { short: 'FR', name: 'Français' },
}

/** Public URL segment → internal (English) folder name, per language. */
const toInternal = Object.fromEntries(
  locales.map((l) => [l, Object.fromEntries(Object.entries(segmentsFor[l]).map(([en, loc]) => [loc, en]))]),
) as Record<Locale, Record<string, string>>

/** Links to the same page in the other languages. */
export function LangSwitch({ locale, serviceSlugs }: { locale: Locale; serviceSlugs: Record<Locale, string>[] }) {
  const pathname = usePathname() || `/${locale}`
  const parts = pathname.split('/').filter(Boolean).slice(1)
  const internal = parts.map((p) => toInternal[locale][p] ?? p)
  // Service slugs are translated, so the server HTML (what search engines read) needs their map. The page's own
  // <link rel="alternate" hreflang> wins once it loads.
  const [alt, setAlt] = useState<Partial<Record<Locale, string>>>({})
  useEffect(() => {
    const found: Partial<Record<Locale, string>> = {}
    for (const l of locales) {
      const el = document.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${langTag[l]}"]`)
      if (el?.href) found[l] = new URL(el.href).pathname
    }
    setAlt(found)
  }, [pathname])
  return (
    <span className="langs">
      {locales
        .filter((l) => l !== locale)
        .map((l) => {
          const target = internal.map((p, i) => (i > 0 && internal[0] === 'services' ? (serviceSlugs.find((s) => s[locale] === p)?.[l] ?? p) : (segmentsFor[l][p] ?? p)))
          return (
            <a key={l} href={alt[l] ?? `/${l}${target.length ? '/' + target.join('/') : ''}`} hrefLang={l} lang={l} className="lang" aria-label={NAMES[l].name}>
              {NAMES[l].short}
            </a>
          )
        })}
    </span>
  )
}
