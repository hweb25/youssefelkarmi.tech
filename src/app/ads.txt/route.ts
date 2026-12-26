import { getPayloadClient } from '@/lib/data'
import { parseClient } from '@/lib/ads'

export const dynamic = 'force-dynamic'

/** Tells ad buyers that this AdSense account may sell ads here. Follows the publisher ID in Site settings. */
export async function GET() {
  const payload = await getPayloadClient()
  const s = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
  const client = parseClient(s.ads?.client)
  if (!client) return new Response('Not found', { status: 404 })
  return new Response(`google.com, ${client.replace('ca-', '')}, DIRECT, f08c47fec0942fa0\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  })
}
