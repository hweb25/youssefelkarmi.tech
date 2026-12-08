'use client'

import { usePathname } from 'next/navigation'

import { esSegments, type Locale } from '@/lib/i18n'

const toInternal = Object.fromEntries(Object.entries(esSegments).map(([en, es]) => [es, en]))

/** Links to the same page in the other language. */
export function LangSwitch({ locale, label, short }: { locale: Locale; label: string; short: string }) {
  const pathname = usePathname() || `/${locale}`
  const other: Locale = locale === 'es' ? 'en' : 'es'
  const parts = pathname.split('/').filter(Boolean).slice(1)
  const internal = locale === 'es' ? parts.map((p) => toInternal[p] ?? p) : parts
  const target = other === 'es' ? internal.map((p) => esSegments[p] ?? p) : internal
  return (
    <a href={`/${other}${target.length ? '/' + target.join('/') : ''}`} hrefLang={other} lang={other} className="lang" aria-label={label}>
      {short}
    </a>
  )
}
