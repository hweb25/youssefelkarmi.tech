import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'

import { Ad } from '@/components/Ad'
import { NewsletterForm } from '@/components/Forms'
import { headingsOf, Rich, videosOf } from '@/components/Rich'
import { Breadcrumbs, Img, JsonLd, PostCard } from '@/components/ui'
import type { Category, Post } from '@/payload-types'
import { findRedirect, getPost, getPostLocales, getCategories, getPosts, getSettings, isCorePost, mediaOf } from '@/lib/data'
import { absolute, formatDate, href, isLocale, t } from '@/lib/i18n'
import { articleSchema, breadcrumbSchema, faqSchema, graph, videoSchema } from '@/lib/jsonld'
import { buildMetadata } from '@/lib/seo'
import { CATEGORY_SOURCES, POST_SOURCES, RELATED_CATEGORIES, closestPost } from '@/lib/link-graph'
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

  // Related articles: the ones picked in the admin first, then the post's neighbours in a fixed ring
  // over its category (next and previous by date). Every article is linked from the same number of
  // others, so older articles are never left without internal links.
  const picked = (post.relatedPosts ?? []).filter((p): p is Post => typeof p === 'object')
  const pool = ((await getPosts(locale, { limit: 300, category: cat?.id })).docs as Post[]).slice().reverse()
  const ring = pool.length > 1 ? pool : ((await getPosts(locale, { limit: 300 })).docs as Post[]).slice().reverse()
  const at = ring.findIndex((p) => p.id === post.id)
  const neighbours: Post[] = []
  if (at >= 0) for (const step of [1, -1, 2, -2, 3, -3, 4, -4]) neighbours.push(ring[(at + step + ring.length * 4) % ring.length])
  const related: Post[] = []
  for (const p of [...picked, ...neighbours]) if (p.id !== post.id && !related.some((r) => r.id === p.id) && related.length < 6) related.push(p)

  // In-text "read also": the most related article of the category by title, one that the related list below
  // does not already show, so each article sends a contextual link to a different neighbour.
  const shown = related.slice(0, 3).map((r) => r.id)
  const readAlso =
    closestPost(post as Post, pool.length > 1 ? pool : ring, shown) ??
    related[3] ??
    // Small categories: every neighbour is already in the related list, so look in the related topics.
    (await (async () => {
      const cats = await getCategories(locale)
      for (const sl of RELATED_CATEGORIES[cat?.slug ?? ''] ?? []) {
        const c = cats.find((x) => x.slug === sl)
        if (!c) continue
        const hit = closestPost(post as Post, (await getPosts(locale, { limit: 300, category: c.id })).docs as Post[], shown)
        if (hit) return hit
      }
      return closestPost(post as Post, ((await getPosts(locale, { limit: 300 })).docs as Post[]).filter(isCorePost), shown)
    })())
  // Split the body before its middle H2 so the box sits inside the text, not after it.
  const root = (post.content as any)?.root
  const kids: any[] = root?.children ?? []
  const h2s = kids.map((n, i) => (n.type === 'heading' && n.tag === 'h2' ? i : -1)).filter((i) => i > 0)
  const cut = h2s.length >= 2 ? h2s[Math.floor(h2s.length / 2)] : -1
  const part = (from: number, to?: number) => ({ ...(post.content as any), root: { ...root, children: kids.slice(from, to) } })
  // Ads sit between sections, never next to the "read also" box, and only in posts long enough to carry them.
  const adTop = h2s.length >= 4 ? h2s[1] : -1
  const adMiddle = h2s.length >= 5 ? h2s[h2s.length - 1] : -1
  // Sources: the article's own, otherwise the official references of its topic.
  const sources = post.sources?.length
    ? post.sources.map((x) => ({ id: String(x.id), url: x.url, title: x.title }))
    : (POST_SOURCES[slug] ?? CATEGORY_SOURCES[cat?.slug ?? ''] ?? []).map((x) => ({ id: x.url, url: x.url, title: x.title[locale] }))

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

          {adTop > 0 ? (
            <>
              <Rich locale={locale} data={part(0, adTop)} />
              <Ad position="postTop" locale={locale} />
              <Rich locale={locale} data={part(adTop, cut)} />
            </>
          ) : (
            <Rich locale={locale} data={cut > 0 ? part(0, cut) : post.content} />
          )}
          {readAlso ? (
            <aside className="read-also" aria-label={{ es: 'Lee también', en: 'Read also', fr: 'À lire aussi' }[locale]}>
              <p className="kicker">{{ es: 'Lee también', en: 'Read also', fr: 'À lire aussi' }[locale]}</p>
              <Link href={href(locale, `/blog/${readAlso.slug}`)} className="read-also__link">
                {readAlso.title}
              </Link>
              {cat ? (
                <p className="read-also__more">
                  {{ es: 'Más artículos de', en: 'More articles on', fr: 'Plus d’articles sur' }[locale]}{' '}
                  <Link href={href(locale, `/blog/category/${cat.slug}`)}>{cat.title}</Link>
                </p>
              ) : null}
            </aside>
          ) : null}
          {adMiddle > 0 ? (
            <>
              <Rich locale={locale} data={part(cut, adMiddle)} />
              <Ad position="postMiddle" locale={locale} />
              <Rich locale={locale} data={part(adMiddle)} />
            </>
          ) : cut > 0 ? (
            <Rich locale={locale} data={part(cut)} />
          ) : null}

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

          <Ad position="postEnd" locale={locale} />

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

          {sources.length ? (
            <section className="box">
              <h2>{d.sources}</h2>
              <ol>
                {sources.map((s) => (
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
            <Ad position="postSidebar" locale={locale} />
          </aside>
        ) : null}
      </div>

      {related.length ? (
        <section className="section">
          <div className="wrap">
            <h2>{d.related}</h2>
            <div className="grid" style={{ marginTop: 32 }}>
              {related.slice(0, 3).map((p) => (
                <PostCard key={p.id} post={p} locale={locale} d={d} />
              ))}
            </div>
            {related.length > 3 ? (
              <ul className="related-more">
                {related.slice(3).map((p) => (
                  <li key={p.id}>
                    <Link href={href(locale, `/blog/${p.slug}`)}>{p.title}</Link>
                  </li>
                ))}
                {cat ? (
                  <li>
                    <Link href={href(locale, `/blog/category/${cat.slug}`)}>
                      {({ es: 'Todos los artículos de ', en: 'All articles in ', fr: 'Tous les articles : ' } as const)[locale]}
                      {cat.title}
                    </Link>
                  </li>
                ) : null}
              </ul>
            ) : null}
          </div>
        </section>
      ) : null}

      <JsonLd
        data={graph(
          articleSchema(post, locale),
          breadcrumbSchema(crumbs),
          post.faq?.length ? faqSchema(post.faq) : null,
          ...videosOf(post.content).map((v) => videoSchema(v, post.excerpt || undefined)),
        )}
      />
    </article>
  )
}
