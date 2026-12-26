import Link from 'next/link'
import { notFound } from 'next/navigation'

import { PostCard, SectionHead } from '@/components/ui'
import { getPayloadClient } from '@/lib/data'
import { href, isLocale, t } from '@/lib/i18n'

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ q?: string }> }

export const metadata = { robots: { index: false, follow: true } }
export const dynamic = 'force-dynamic'

/** Site-wide search across posts, services and pages (Postgres ILIKE). */
export default async function Search({ params, searchParams }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const d = t(locale)
  const q = ((await searchParams).q ?? '').trim().slice(0, 100)
  const payload = await getPayloadClient()

  const [posts, services, pages] = q
    ? await Promise.all([
        payload.find({
          collection: 'posts',
          locale,
          where: {
            and: [
              { _status: { equals: 'published' } },
              { or: [{ title: { like: q } }, { excerpt: { like: q } }, { focusKeyword: { like: q } }] },
            ],
          },
          limit: 24,
          depth: 1,
        }),
        payload.find({
          collection: 'services',
          locale,
          where: { and: [{ _status: { equals: 'published' } }, { or: [{ title: { like: q } }, { summary: { like: q } }] }] },
          limit: 10,
        }),
        payload.find({ collection: 'pages', locale, where: { and: [{ _status: { equals: 'published' } }, { title: { like: q } }] }, limit: 10 }),
      ])
    : [null, null, null]
  const total = (posts?.totalDocs ?? 0) + (services?.totalDocs ?? 0) + (pages?.totalDocs ?? 0)

  return (
    <div className="wrap">
      <div className="page-head">
        <SectionHead as="h1" title={d.searchTitle} />
        <form role="search" className="inline-form" action={href(locale, '/search')}>
          <label className="sr-only" htmlFor="q">
            {d.search}
          </label>
          <input id="q" type="search" name="q" defaultValue={q} placeholder={d.searchPlaceholder} />
          <button className="btn btn--primary" type="submit">
            {d.search}
          </button>
        </form>
      </div>
      {q ? (
        <>
          <p className="meta" style={{ marginBottom: 32 }}>
            {d.resultsFor} “{q}”: {total}
          </p>
          {total === 0 ? <p className="empty">{d.noResults}</p> : null}
          {services?.docs.length || pages?.docs.length ? (
            <ul className="chips">
              {services?.docs.map((s) => (
                <li key={`s${s.id}`}>
                  <Link href={href(locale, '/services') + `#${s.slug}`}>{s.title}</Link>
                </li>
              ))}
              {pages?.docs.map((p) => (
                <li key={`p${p.id}`}>
                  <Link href={href(locale, `/${p.slug}`)}>{p.title}</Link>
                </li>
              ))}
            </ul>
          ) : null}
          {posts?.docs.length ? (
            <h2 className="sr-only">{{ es: 'Artículos', en: 'Articles', fr: 'Articles' }[locale]}</h2>
          ) : null}
          {posts?.docs.length ? (
            <div className="grid">
              {posts.docs.map((p) => (
                <PostCard key={p.id} post={p} locale={locale} d={d} />
              ))}
            </div>
          ) : null}
        </>
      ) : null}
    </div>
  )
}
