import { NextResponse } from 'next/server'

import { AFFILIATES } from '@/lib/affiliates'

/** Affiliate redirect: /go/booking → the owner's affiliate link (or the official site until it is set). */
export async function GET(_req: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params
  const a = AFFILIATES[key]
  if (!a) return new NextResponse('Not found', { status: 404, headers: { 'X-Robots-Tag': 'noindex' } })
  return NextResponse.redirect(a.url || a.fallback, { status: 302, headers: { 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' } })
}
