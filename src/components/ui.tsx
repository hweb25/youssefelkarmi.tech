import Image from 'next/image'
import Link from 'next/link'

import type { Category, Post } from '@/payload-types'
import { formatDate, href, type Dict, type Locale } from '@/lib/i18n'
import { mediaOf } from '@/lib/data'
import { type ArtKind, SectionArt } from '@/components/SectionArt'

export function Img({
  media,
  size,
  sizes,
  priority,
  className,
  alt,
}: {
  media: unknown
  /** Empty when the text beside the image already says the same. */
  alt?: string
  size?: 'thumb' | 'card' | 'og' | 'wide'
  sizes?: string
  priority?: boolean
  className?: string
}) {
  const m = mediaOf(media)
  if (!m?.url) return null
  type Variant = { url?: string | null; width?: number | null; height?: number | null }
  const variant: Variant | null = size ? ((m.sizes as Record<string, Variant> | undefined)?.[size] ?? null) : null
  // Payload returns absolute URLs (https://site/api/media/file/...). next/image only allows our own
  // relative /api/media/file/** path (localPatterns), so strip the origin or the optimizer answers 400.
  const src = (variant?.url ?? m.url).replace(/^https?:\/\/[^/]+(?=\/api\/media\/file\/)/, '')
  const width = variant?.width ?? m.width ?? 1200
  const height = variant?.height ?? m.height ?? 800
  return (
    <Image
      src={src}
      alt={alt ?? m.alt ?? ''}
      width={width}
      height={height}
      sizes={sizes ?? '(max-width: 768px) 100vw, 768px'}
      priority={priority}
      fetchPriority={priority ? 'high' : undefined}
      className={className}
    />
  )
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}

export function Breadcrumbs({ items }: { items: { name: string; url: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      <ol>
        {items.map((it, i) => (
          <li key={it.url}>
            {i < items.length - 1 ? <Link href={it.url}>{it.name}</Link> : <span aria-current="page">{it.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

type CardPost = Pick<Post, 'title' | 'slug' | 'excerpt' | 'heroImage' | 'publishedAt' | 'readingTime' | 'categories'>

export function PostCard({ post, locale, d, priority }: { post: CardPost; locale: Locale; d: Dict; priority?: boolean }) {
  const cat = (post.categories ?? []).find((c): c is Category => typeof c === 'object')
  return (
    <article className="card">
      {post.heroImage ? (
        <Link href={href(locale, `/blog/${post.slug}`)} className="card__media" tabIndex={-1} aria-hidden="true">
          <Img media={post.heroImage} size="card" sizes="(max-width: 700px) 100vw, 400px" priority={priority} />
        </Link>
      ) : null}
      <div className="card__body">
        <h3 className="card__title">
          <Link href={href(locale, `/blog/${post.slug}`)}>{post.title}</Link>
        </h3>
        {post.excerpt ? <p className="card__text">{post.excerpt}</p> : null}
        <p className="meta">
          {cat ? `${cat.title} · ` : ''}
          {formatDate(post.publishedAt, locale)}
          {post.readingTime ? ` · ${post.readingTime} ${d.minRead}` : ''}
        </p>
      </div>
    </article>
  )
}

export function SectionHead({ title, intro, as: Tag = 'h2' }: { title: string; intro?: string | null; as?: 'h1' | 'h2' }) {
  return (
    <header className="section-head">
      <Tag>{title}</Tag>
      {intro ? <p className="lead">{intro}</p> : null}
    </header>
  )
}

/** Page header with the owner's arch-framed portrait on the right (falls back to a plain header). */
export function PhotoHead({
  photo,
  className,
  children,
}: {
  photo?: unknown
  className?: string
  children: React.ReactNode
}) {
  const hasPhoto = Boolean(mediaOf(photo))
  return (
    <div className={['page-head', className, hasPhoto ? 'page-head--photo' : ''].filter(Boolean).join(' ')}>
      <div>{children}</div>
      {hasPhoto ? (
        <div className="portrait portrait--about">
          <span className="portrait__blob" aria-hidden="true" />
          <div className="portrait__img">
            <Img media={photo} priority sizes="(max-width: 900px) 70vw, 380px" />
          </div>
        </div>
      ) : null}
    </div>
  )
}

/** Page header with a section illustration on the right (the owner's photo is kept for Home and About). */
export function ArtHead({ art, locale, className, children }: { art: ArtKind; locale: Locale; className?: string; children: React.ReactNode }) {
  return (
    <div className={['page-head', className, 'page-head--photo page-head--art'].filter(Boolean).join(' ')}>
      <div>{children}</div>
      <SectionArt kind={art} locale={locale} />
    </div>
  )
}
