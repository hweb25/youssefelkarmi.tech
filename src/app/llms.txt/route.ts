import { buildLlms } from '@/lib/llms'

export const dynamic = 'force-dynamic'

export async function GET() {
  return new Response(await buildLlms(false), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600, s-maxage=3600' },
  })
}
