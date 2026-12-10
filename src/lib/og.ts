import { createHmac } from 'node:crypto'

/**
 * Generated social preview images (1200×630) for pages without their own image.
 * The URL is signed so the route only renders titles this site asked for.
 */
const sign = (text: string) =>
  createHmac('sha256', process.env.PAYLOAD_SECRET || 'og').update(text).digest('base64url').slice(0, 16)

export const OG_TITLE_MAX = 110

export function ogImagePath(title: string, locale: string): string {
  const t = title.replace(/\s*\|\s*Youssef El Karmi$/, '').slice(0, OG_TITLE_MAX)
  const q = new URLSearchParams({ t, l: locale, s: sign(`${locale}:${t}`) })
  return `/opengraph?${q.toString()}`
}

export const ogSignatureValid = (t: string, l: string, s: string | null) => !!s && sign(`${l}:${t}`) === s
