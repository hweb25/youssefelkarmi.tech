import { Breadcrumbs, Img } from '@/components/ui'

type Crumb = { name: string; url: string }

/**
 * Full-bleed header for list pages (blog, categories), in the same style as article covers:
 * up to four post photos cross-fade slowly behind the title. Decorative only (aria-hidden).
 */
export function ListHero({ crumbs, title, intro, images, facts, children }: { crumbs: Crumb[]; title: string; intro?: string | null; images: unknown[]; facts?: string[]; children?: React.ReactNode }) {
  const pics = images.filter(Boolean).slice(0, 4)
  return (
    <header className={`article-cover list-hero${pics.length ? ' article-cover--img' : ''}`}>
      {pics.length ? (
        <div className={`article-cover__bg list-hero__stack list-hero__stack--${pics.length}`} aria-hidden="true">
          {pics.map((m, i) => (
            <div key={i} className="list-hero__pic" style={{ animationDelay: `${i * 6}s` }}>
              <Img media={m} size="wide" priority={i === 0} sizes="100vw" />
            </div>
          ))}
        </div>
      ) : null}
      <div className="wrap article-cover__inner">
        <Breadcrumbs items={crumbs} />
        <h1>{title}</h1>
        {intro ? <p className="list-hero__intro">{intro}</p> : null}
        {facts?.length ? (
          <ul className="list-hero__facts">
            {facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        ) : null}
        {children}
      </div>
    </header>
  )
}
