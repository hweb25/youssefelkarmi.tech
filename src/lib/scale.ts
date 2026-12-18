import type { Locale } from './i18n'

/**
 * Size figures for each employer, shown next to its description (home cards, blog project lists,
 * llms.txt). PLACEHOLDERS: fill in real figures, e.g. '$10B+ annual revenue'. An empty slot shows
 * nothing, so the site never displays a placeholder. Only use figures the owner has confirmed.
 */
export const SCALE = {
  beauty: { es: '', en: '', fr: '' }, // global beauty retailer (Mexico)
  food: { es: '', en: '', fr: '' }, // global food group (2 US brands)
  autoParts: { es: '', en: '', fr: '' }, // US auto parts retailer
  portfolio: { es: '', en: '', fr: '' }, // 5-brand e-commerce portfolio (already says $10M+ a year)
  jewellery: { es: '', en: '', fr: '' }, // silver jewellery e-commerce
  lawFirm: { es: '', en: '', fr: '' }, // US law firm
} satisfies Record<string, Record<Locale, string>>

export type ScaleKey = keyof typeof SCALE

/** " · <figure>" when a figure is filled in for this employer and language, otherwise "". */
export const scale = (key: ScaleKey, locale: Locale): string => (SCALE[key][locale] ? ` · ${SCALE[key][locale]}` : '')
