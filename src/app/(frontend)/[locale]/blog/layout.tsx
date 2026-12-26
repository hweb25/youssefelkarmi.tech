import { AutoAds } from '@/components/AutoAds'
import { adsClient, autoAds } from '@/lib/ads'
import { getSettings } from '@/lib/data'
import { isLocale } from '@/lib/i18n'

/** Ads belong to the blog only: posts, the list and the categories. */
export default async function BlogLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const s = isLocale(locale) ? await getSettings(locale) : null
  return (
    <>
      {children}
      {s && autoAds(s) ? <AutoAds client={adsClient(s)!} host="youssefelkarmi.tech" /> : null}
    </>
  )
}
