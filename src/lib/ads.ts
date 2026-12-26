import type { SiteSetting } from '@/payload-types'

export type AdPosition = 'postTop' | 'postMiddle' | 'postEnd' | 'postSidebar' | 'listMiddle' | 'listBottom'

/** Publisher ID from whatever was pasted: "ca-pub-…", "pub-…" or the whole AdSense snippet. */
export const parseClient = (v: unknown): string | null => {
  const m = /pub-(\d{16})(?!\d)/.exec(String(v ?? ''))
  return m ? `ca-pub-${m[1]}` : null
}

/** Ad unit number from the number itself or the whole AdSense snippet. */
export const parseSlot = (v: unknown): string | null => {
  const s = String(v ?? '').trim()
  return /data-ad-slot\s*=\s*["']?(\d{6,20})/.exec(s)?.[1] ?? (/^\d{6,20}$/.test(s) ? s : null)
}

/** The publisher ID, only while ads are switched on in the dashboard. */
export const adsClient = (s: Pick<SiteSetting, 'ads'>): string | null => (s.ads?.enabled ? parseClient(s.ads.client) : null)

export const adSlot = (s: Pick<SiteSetting, 'ads'>, position: AdPosition): string | null => (adsClient(s) ? parseSlot(s.ads?.[position]) : null)

/** True while ads are on but no position has its own ad unit code, so AdSense places them itself. */
export const autoAds = (s: Pick<SiteSetting, 'ads'>): boolean =>
  Boolean(adsClient(s)) && !(['postTop', 'postMiddle', 'postEnd', 'postSidebar', 'listMiddle', 'listBottom'] as const).some((p) => adSlot(s, p))
