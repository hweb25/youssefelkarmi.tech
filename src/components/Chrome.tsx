import Link from 'next/link'

import { getCategories, getLegalPages, getNavigation, getSettings } from '@/lib/data'
import { href, t, type Locale } from '@/lib/i18n'
import { SERVICE_SLUGS } from '@/lib/service-pages'
import { CookieSettingsButton } from './CookieConsent'

import { NewsletterForm } from './Forms'
import { LangSwitch } from './LangSwitch'
import { MenuCloser } from './MenuCloser'
import { ThemeToggle } from './ThemeToggle'

export async function Header({ locale }: { locale: Locale }) {
  const [nav, settings, cats] = await Promise.all([getNavigation(locale), getSettings(locale), getCategories(locale)])
  const d = t(locale)
  // The Blog item lists every category, so a new category shows up in the menu without editing the navigation.
  const items = (nav.header ?? []).map((it) => {
    if (it.href !== '/blog') return it
    const kids = it.children ?? []
    const have = new Set(kids.map((k) => k.href))
    const extra = cats
      .filter((c) => !have.has(`/blog/category/${c.slug}`))
      .map((c) => ({ id: `cat-${c.id}`, label: c.title, href: `/blog/category/${c.slug}`, description: null }))
    return { ...it, children: [...kids, ...extra] }
  })
  // Portfolio sits right after Experience unless the CMS navigation already has it.
  if (!items.some((it) => it.href === '/portfolio')) {
    const at = items.findIndex((it) => it.href === '/experience')
    items.splice(at + 1, 0, { id: 'portfolio', label: { es: 'Portafolio', en: 'Portfolio', fr: 'Portfolio' }[locale], href: '/portfolio', children: [] } as unknown as (typeof items)[number])
  }
  return (
    <header className="site-header">
      <MenuCloser />
      <a className="skip" href="#main">
        {d.skip}
      </a>
      <div className="wrap site-header__inner">
        <Link href={href(locale, '/')} className="brand" aria-label={settings.siteName}>
          <span className="brand__mark" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/youssef-96.webp" alt="" width={42} height={42} />
          </span>
          <span className="brand__name">{settings.siteName}</span>
        </Link>

        {/* CSS-only mobile menu: the checkbox toggles the nav below 960px; desktop always shows it. */}
        <input type="checkbox" id="nav-toggle" className="nav-check sr-only" aria-label={d.menu} />
        <label htmlFor="nav-toggle" className="nav-burger" aria-hidden="true">
          <span className="burger" />
        </label>
        <nav aria-label="Main" className="nav">
            <ul>
              {items.map((it) =>
                it.children?.length ? (
                  <li key={it.id} className="nav__mega">
                    <details>
                      <summary>{it.label}</summary>
                      <div className="mega">
                        <Link href={href(locale, it.href)} className="mega__all">
                          {it.label} →
                        </Link>
                        <ul>
                          {it.children.map((c) => (
                            <li key={c.id}>
                              <Link href={href(locale, c.href)}>
                                <strong>{c.label}</strong>
                                {c.description ? <span>{c.description}</span> : null}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </details>
                  </li>
                ) : (
                  <li key={it.id}>
                    <Link href={href(locale, it.href)}>{it.label}</Link>
                  </li>
                ),
              )}
            </ul>
            <div className="nav__tools">
              <Link href={href(locale, '/search')} className="icon-link" aria-label={d.search}>
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
              </Link>
              <ThemeToggle label={{ es: 'Cambiar entre modo claro y oscuro', en: 'Switch between light and dark mode', fr: 'Basculer entre le mode clair et le mode sombre' }[locale]} />
              <LangSwitch locale={locale} serviceSlugs={SERVICE_SLUGS} />
              {nav.headerCta?.label && nav.headerCta.href ? (
                <Link href={href(locale, nav.headerCta.href)} className="btn btn--small">
                  {nav.headerCta.label}
                </Link>
              ) : null}
            </div>
        </nav>
      </div>
    </header>
  )
}

export async function Footer({ locale }: { locale: Locale }) {
  const [nav, settings, legal, cats] = await Promise.all([getNavigation(locale), getSettings(locale), getLegalPages(locale), getCategories(locale)])
  const d = t(locale)
  // The topics column lists every category, so new ones appear without editing the navigation.
  const cols = (nav.footerColumns ?? []).map((c) => {
    const links = c.links ?? []
    if (!links.some((l) => l.href.startsWith('/blog/category/'))) return c
    const have = new Set(links.map((l) => l.href))
    const extra = cats.filter((x) => !have.has(`/blog/category/${x.slug}`)).map((x) => ({ id: `cat-${x.id}`, label: x.title, href: `/blog/category/${x.slug}` }))
    return { ...c, links: [...links, ...extra] }
  })
  const hasLegalCol = cols.some((c) => /legal/i.test(c.title))
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__news">
          <div>
            <h2>{d.newsletterTitle}</h2>
            <p>{d.newsletterText}</p>
          </div>
          <NewsletterForm locale={locale} d={d} source="footer" />
        </div>
        <div className="site-footer__grid">
          <div>
            <p className="brand">
              <span className="brand__mark" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/youssef-96.webp" alt="" width={42} height={42} />
              </span>
              <span className="brand__name">{settings.siteName}</span>
            </p>
            {settings.tagline ? <p className="muted">{settings.tagline}</p> : null}
            {settings.sameAs?.length ? (
              <ul className="social">
                {settings.sameAs.map((s) => (
                  <li key={s.id}>
                    <a href={s.url} rel="me noopener" target="_blank">
                      {s.network}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          {cols.map((c) => (
            <div key={c.id}>
              <h3>{c.title}</h3>
              <ul>
                {(c.links ?? []).map((l) => (
                  <li key={l.id}>
                    <Link href={href(locale, l.href)}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {!hasLegalCol && legal.length ? (
            <div>
              <h3>Legal</h3>
              <ul>
                {legal.map((p) => (
                  <li key={p.id}>
                    <Link href={href(locale, `/${p.slug}`)}>{p.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
        <p className="site-footer__legal">
          © {new Date().getFullYear()} {settings.personName}. {d.rights} ·{' '}
          <a href={`/feed/${locale}`}>{d.rss}</a> · <CookieSettingsButton locale={locale} />
        </p>
      </div>
    </footer>
  )
}
