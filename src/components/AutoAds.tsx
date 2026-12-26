'use client'

import { useEffect } from 'react'

import { adsAllowed, loadAdsScript } from './AdSlot'

/** Lets AdSense choose the places itself (Auto ads) on blog pages, while no ad unit has its own code yet. */
export function AutoAds({ client, host }: { client: string; host: string }) {
  useEffect(() => {
    // Google counts real impressions, so other copies of the site never load it.
    if (location.hostname !== host) return
    const start = () => {
      if (adsAllowed()) loadAdsScript(client)
    }
    start()
    window.addEventListener('ads-allowed', start)
    return () => window.removeEventListener('ads-allowed', start)
  }, [client, host])
  return null
}
