import { AdUnit } from '@/components/AdSlot'
import { type AdPosition, adSlot, adsClient } from '@/lib/ads'
import { getSettings } from '@/lib/data'
import type { Locale } from '@/lib/i18n'

/** An ad position. Renders nothing until its code is filled in and ads are on (Site settings, Ads tab). */
export async function Ad({ position, locale }: { position: AdPosition; locale: Locale }) {
  const s = await getSettings(locale)
  const client = adsClient(s)
  const slot = adSlot(s, position)
  if (!client || !slot) return null
  const variant = position === 'postSidebar' ? 'sidebar' : position.startsWith('list') ? 'list' : 'article'
  return <AdUnit key={position} client={client} slot={slot} variant={variant} locale={locale} host="youssefelkarmi.tech" />
}
