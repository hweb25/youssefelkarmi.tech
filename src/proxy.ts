import { type NextRequest, NextResponse } from 'next/server'

const LOCALES = ['es', 'en', 'fr']

/** Paths that never get a language prefix. */
const BYPASS = /^\/(admin|api|go\/|_next|feed|md|media|sitemap|robots|llms|icon|favicon|apple-touch|opengraph)|\.[a-z0-9]{2,5}$/i

/** Adds the language prefix: "/" → "/es" (or "/en" / "/fr" for English or French browsers), "/blog" → "/es/blog". */
export function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl
  if (BYPASS.test(pathname) && !/^\/(es|en|fr)\/blog\/[^/]+\.md$/.test(pathname)) return NextResponse.next()
  const first = pathname.split('/')[1]
  if (LOCALES.includes(first)) return NextResponse.next()

  const accept = req.headers.get('accept-language') ?? ''
  // The browser's first language decides on "/" only; every other path defaults to Spanish.
  const first2 = accept.trim().slice(0, 2).toLowerCase()
  const locale = pathname === '/' && (first2 === 'en' || first2 === 'fr') ? first2 : 'es'
  const url = req.nextUrl.clone()
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`
  url.search = search
  const res = NextResponse.redirect(url, pathname === '/' ? 307 : 308)
  if (pathname === '/') res.headers.set('Vary', 'Accept-Language')
  return res
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|api|admin).*)'],
}
