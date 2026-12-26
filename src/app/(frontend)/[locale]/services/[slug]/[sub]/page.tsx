import { notFound, permanentRedirect } from 'next/navigation'

import { ServiceLanding } from '@/components/ServiceLanding'
import { getSettings } from '@/lib/data'
import { href, isLocale } from '@/lib/i18n'
import { buildMetadata } from '@/lib/seo'
import { findService, findServiceAnyLocale, findSub, findSubAnyLocale, servicePath } from '@/lib/service-pages'

export const revalidate = 3600
export const dynamicParams = true
export function generateStaticParams() {
  return [] // rendered on first request, then cached; the database is not available at build time
}

type Props = { params: Promise<{ locale: string; slug: string; sub: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale, slug, sub } = await params
  if (!isLocale(locale)) return {}
  const s = findService(locale, slug)
  const ss = s && findSub(locale, s, sub)
  if (!s || !ss) return {}
  const c = ss.copy[locale]
  return buildMetadata({
    locale,
    path: servicePath(locale, s, ss),
    pathByLocale: { es: servicePath('es', s, ss), en: servicePath('en', s, ss), fr: servicePath('fr', s, ss) },
    title: c.metaTitle,
    description: c.metaDescription,
    keywords: c.keywords,
  })
}

export default async function SubServiceRoute({ params }: Props) {
  const { locale, slug, sub } = await params
  if (!isLocale(locale)) notFound()
  const s = findService(locale, slug)
  const ss = s && findSub(locale, s, sub)
  if (!s || !ss) {
    const other = findServiceAnyLocale(slug)
    const otherSub = other && findSubAnyLocale(other, sub)
    if (other && otherSub) permanentRedirect(href(locale, servicePath(locale, other, otherSub)))
    notFound()
  }
  const settings = await getSettings(locale)
  return <ServiceLanding locale={locale} service={s} sub={ss} bookingUrl={settings.bookingUrl} />
}
