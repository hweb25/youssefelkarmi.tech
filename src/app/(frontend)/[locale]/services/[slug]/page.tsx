import { notFound, permanentRedirect } from 'next/navigation'

import { ServiceLanding } from '@/components/ServiceLanding'
import { getSettings } from '@/lib/data'
import { href, isLocale } from '@/lib/i18n'
import { buildMetadata } from '@/lib/seo'
import { findService, findServiceAnyLocale, servicePath } from '@/lib/service-pages'

export const revalidate = 3600
export const dynamicParams = true
export function generateStaticParams() {
  return [] // rendered on first request, then cached; the database is not available at build time
}

type Props = { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const s = findService(locale, slug)
  if (!s) return {}
  const c = s.copy[locale]
  return buildMetadata({
    locale,
    path: servicePath(locale, s),
    pathByLocale: { es: servicePath('es', s), en: servicePath('en', s), fr: servicePath('fr', s) },
    title: c.metaTitle,
    description: c.metaDescription,
    keywords: c.keywords,
  })
}

export default async function ServicePageRoute({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()
  const s = findService(locale, slug)
  if (!s) {
    const other = findServiceAnyLocale(slug)
    if (other) permanentRedirect(href(locale, servicePath(locale, other)))
    notFound()
  }
  const settings = await getSettings(locale)
  return <ServiceLanding locale={locale} service={s} bookingUrl={settings.bookingUrl} />
}
