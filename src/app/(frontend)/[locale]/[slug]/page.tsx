import { notFound, permanentRedirect } from 'next/navigation'

import { Rich } from '@/components/Rich'
import { Breadcrumbs, JsonLd, SectionHead } from '@/components/ui'
import { findRedirect, getPage } from '@/lib/data'
import { formatDate, href, isLocale, t } from '@/lib/i18n'
import { breadcrumbSchema, graph } from '@/lib/jsonld'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 3600
export const dynamicParams = true
export function generateStaticParams() {
  return []
}

type Props = { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const page = await getPage(locale, slug)
  if (!page) return {}
  return buildMetadata({ locale, path: `/${slug}`, title: page.title, description: page.intro, meta: page.meta })
}

export default async function GenericPage({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()
  const page = await getPage(locale, slug)
  if (!page) {
    const to = await findRedirect(`/${locale}/${slug}`)
    if (to) permanentRedirect(to)
    notFound()
  }
  const d = t(locale)
  const crumbs = [
    { name: d.home, url: href(locale, '/') },
    { name: page.title, url: href(locale, `/${slug}`) },
  ]
  return (
    <div className="wrap" style={{ maxWidth: 860 }}>
      <div className="page-head">
        <Breadcrumbs items={crumbs} />
        <SectionHead as="h1" title={page.title} intro={page.intro} />
        <p className="meta">
          {d.updated} {formatDate(page.updatedAt, locale)}
        </p>
      </div>
      <Rich data={page.content} />
      <JsonLd data={graph(breadcrumbSchema(crumbs))} />
    </div>
  )
}
