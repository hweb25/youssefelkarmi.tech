import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'

import { NewsletterForm } from '@/components/Forms'
import { headingsOf, Rich } from '@/components/Rich'
import { Breadcrumbs, Img, JsonLd, PostCard } from '@/components/ui'
import type { Category, Post } from '@/payload-types'
import { findRedirect, getPost, getPostLocales, getPosts, getSettings, mediaOf } from '@/lib/data'
import { absolute, formatDate, href, isLocale, t } from '@/lib/i18n'
import { articleSchema, breadcrumbSchema, faqSchema, graph } from '@/lib/jsonld'
import { buildMetadata } from '@/lib/seo'
import { serviceForCategory, servicePath } from '@/lib/service-pages'

export const revalidate = 3600
export const dynamicParams = true
export function generateStaticParams() {
  return []
}

type Props = { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const post = await getPost(locale, slug)
  if (!post) return {}
  return buildMetadata({
    locale,
    path: `/blog/${slug}`,
    title: post.title,
    description: post.excerpt,
    meta: post.meta,
    image: post.heroImage,
    type: 'article',
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    availableLocales: await getPostLocales(slug),
  })
}

export default async function PostPage({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()
  const post = await getPost(locale, slug)
  if (!post) {
    const to = await findRedirect(`/${locale}/blog/${slug}`)
    if (to) permanentRedirect(to)
    notFound()
  }
  const d = t(locale)
  const settings = await getSettings(locale)
  const cat = (post.categories ?? []).find((c): c is Category => typeof c === 'object')
  const headings = headingsOf(post.content)

  let related = (post.relatedPosts ?? []).filter((p): p is Post => typeof p === 'object').slice(0, 3)
  if (related.length < 3) {
    const more = await getPosts(locale, { limit: 4, category: cat?.id, exclude: post.id })
    related = [...related, ...more.docs.filter((p) => !related.some((r) => r.id === p.id)) as Post[]].slice(0, 3)
  }

  const url = absolute(href(locale, `/blog/${slug}`))
  const crumbs = [
    { name: d.home, url: href(locale, '/') },
    { name: d.blogTitle, url: href(locale, '/blog') },
    ...(cat ? [{ name: cat.title, url: href(locale, `/blog/category/${cat.slug}`) }] : []),
    { name: post.title, url: href(locale, `/blog/${slug}`) },
  ]
  const photo = mediaOf(settings.photo)
  const svc = serviceForCategory(cat?.slug)

  return (
    <article>
      <header className={`article-cover${mediaOf(post.heroImage) ? ' article-cover--img' : ''}`}>
        {mediaOf(post.heroImage) ? (
          <div className="article-cover__bg" aria-hidden="true">
            <Img media={post.heroImage} size="wide" priority sizes="100vw" />
          </div>
        ) : null}
        <div className="wrap narrow article-cover__inner" style={{ maxWidth: 1000 }}>
          <Breadcrumbs items={crumbs} />
          <h1>{post.title}</h1>
          <p className="meta">
            {cat ? `${cat.title} · ` : ''}
            {settings.personName} · {d.published} {formatDate(post.publishedAt, locale)}
            {post.updatedAt && post.publishedAt && post.updatedAt.slice(0, 10) !== post.publishedAt.slice(0, 10)
              ? ` · ${d.updated} ${formatDate(post.updatedAt, locale)}`
              : ''}
            {post.readingTime ? ` · ${post.readingTime} ${d.minRead}` : ''}
          </p>
        </div>
      </header>

      <div className="wrap article-layout">
        <div>
          {headings.length > 1 ? (
            <details className="toc toc--mobile">
              <summary>{d.toc}</summary>
              <ol>
                {headings.map((h) => (
                  <li key={h.id} className={h.level === 3 ? 'lvl3' : undefined}>
                    <a href={`#${h.id}`}>{h.text}</a>
                  </li>
                ))}
              </ol>
            </details>
          ) : null}
          {post.excerpt ? <p className="answer">{post.excerpt}</p> : null}

          {post.keyTakeaways?.length ? (
            <aside className="box">
              <h2>{d.keyTakeaways}</h2>
              <ul>
                {post.keyTakeaways.map((k) => (
                  <li key={k.id}>{k.text}</li>
                ))}
              </ul>
            </aside>
          ) : null}

          <Rich data={post.content} />

          {post.faq?.length ? (
            <section className="faq">
              <h2>{d.faq}</h2>
              {post.faq.map((f) => (
                <details key={f.id}>
                  <summary>{f.question}</summary>
                  <p>{f.answer}</p>
                </details>
              ))}
            </section>
          ) : null}

          {svc ? (
            <aside className="box service-box">
              <p className="kicker">{{ es: '¿Necesitas ayuda con esto?', en: 'Need help with this?', fr: 'Besoin d’aide sur ce sujet ?' }[locale]}</p>
              <p>
                <Link href={href(locale, servicePath(locale, svc))}>
                  <strong>{svc.copy[locale].title}</strong>
                </Link>
                {': '}
                {svc.copy[locale].metaDescription}
              </p>
            </aside>
          ) : null}

          {post.sources?.length ? (
            <section className="box">
              <h2>{d.sources}</h2>
              <ol>
                {post.sources.map((s) => (
                  <li key={s.id}>
                    <a href={s.url} rel="noopener" target="_blank">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {post.aiAssisted ? <p className="disclosure">{d.aiDisclosure}</p> : null}

          <div className="share" aria-label={d.share}>
            <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener">
              LinkedIn
            </a>
            <a href={`https://x.com/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(post.title)}`} target="_blank" rel="noopener">
              X
            </a>
            <a href={`https://wa.me/?text=${encodeURIComponent(`${post.title} ${url}`)}`} target="_blank" rel="noopener">
              WhatsApp
            </a>
          </div>

          <section className="author-box" aria-label={d.aboutAuthor}>
            {photo ? <Img media={photo} size="thumb" sizes="72px" /> : <span className="avatar" aria-hidden="true">YK</span>}
            <div>
              <p style={{ margin: 0 }}>
                <strong>
                  <Link href={href(locale, '/about')}>{settings.personName}</Link>
                </strong>
                {settings.jobTitle ? <span className="muted"> · {settings.jobTitle}</span> : null}
              </p>
              {settings.shortBio ? <p className="muted" style={{ margin: '6px 0 0' }}>{settings.shortBio}</p> : null}
            </div>
          </section>

          <section className="callout" style={{ marginTop: 48 }}>
            <div>
              <h2 style={{ fontSize: '1.6rem' }}>{d.newsletterTitle}</h2>
              <p className="muted" style={{ margin: 0 }}>{d.newsletterText}</p>
            </div>
            <NewsletterForm locale={locale} d={d} source={`post:${slug}`} />
          </section>
        </div>

        {headings.length > 1 ? (
          <aside className="article-aside">
            <nav className="toc" aria-label={d.toc}>
              <h2>{d.toc}</h2>
              <ol>
                {headings.map((h) => (
                  <li key={h.id} className={h.level === 3 ? 'lvl3' : undefined}>
                    <a href={`#${h.id}`}>{h.text}</a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
        ) : null}
      </div>

      {related.length ? (
        <section className="section">
          <div className="wrap">
            <h2>{d.related}</h2>
            <div className="grid" style={{ marginTop: 32 }}>
              {related.map((p) => (
                <PostCard key={p.id} post={p} locale={locale} d={d} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <JsonLd
        data={graph(
          articleSchema(post, locale),
          breadcrumbSchema(crumbs),
          post.faq?.length ? faqSchema(post.faq) : null,
        )}
      />
    </article>
  )
}
