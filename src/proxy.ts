import { type NextRequest, NextResponse } from 'next/server'

const LOCALES = ['es', 'en']

/** Paths that never get a language prefix. */
const BYPASS = /^\/(admin|api|_next|feed|md|media|sitemap|robots|llms|icon|favicon|apple-touch|opengraph)|\.[a-z0-9]{2,5}$/i

/** Adds the language prefix: "/" → "/es" (or "/en" for English browsers), "/blog" → "/es/blog". */
export function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl
  if (BYPASS.test(pathname) && !/^\/(es|en)\/blog\/[^/]+\.md$/.test(pathname)) return NextResponse.next()
  const first = pathname.split('/')[1]
  if (LOCALES.includes(first)) return NextResponse.next()

  const accept = req.headers.get('accept-language') ?? ''
  const prefersEn = /^en\b/i.test(accept.trim()) && !/\bes\b/i.test(accept.split(',')[0] ?? '')
  const locale = pathname === '/' && prefersEn ? 'en' : 'es'
  const url = req.nextUrl.clone()
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`
  url.search = search
  return NextResponse.redirect(url, pathname === '/' ? 307 : 308)
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|api|admin).*)'],
}
