import { notFound, permanentRedirect } from 'next/navigation'

import { href } from '@/lib/i18n'
import { blogMetadata, BlogList, pageOf } from '@/components/BlogList'

export const revalidate = 3600
export const dynamicParams = true
export function generateStaticParams() {
  return []
}

type Props = { params: Promise<{ locale: string; n: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale, n } = await params
  return blogMetadata(locale, pageOf(n))
}

/** Blog list pages 2+ (/blog/page/2); page 1 is /blog. */
export default async function BlogPage({ params }: Props) {
  const { locale, n } = await params
  if (!/^\d+$/.test(n)) notFound()
  const page = pageOf(n)
  if (page === 1) permanentRedirect(href(locale as 'es', '/blog'))
  return <BlogList locale={locale} page={page} />
}
