import { readFile } from 'node:fs/promises'
import path from 'node:path'

import { ImageResponse } from 'next/og'
import sharp from 'sharp'

import { getSettings, mediaOf } from '@/lib/data'
import { OG_TITLE_MAX, ogSignatureValid } from '@/lib/og'

export const runtime = 'nodejs'

const INK = '#000000'
const PAPER = '#ffffff'
const ACCENT = '#000000'

const ROLE = {
  es: 'Product Owner · SEO y GEO · E-commerce · IA',
  en: 'Product Owner · SEO & GEO · E-commerce · AI',
  fr: 'Product Owner · SEO et GEO · E-commerce · IA',
}

const font = (w: number) => readFile(path.join(process.cwd(), 'public/fonts', `manrope-${w}.ttf`))

let cached: { file: string; uri: string } | null = null

/** The headshot, cropped to a portrait JPEG (the renderer cannot read WebP). */
async function photo(): Promise<string | null> {
  try {
    const s = await getSettings('es')
    const file = mediaOf(s.photo)?.filename
    if (!file) return null
    if (cached?.file === file) return cached.uri
    const buf = await sharp(path.join(process.cwd(), 'media', file))
      .resize(600, 760, { fit: 'cover', position: 'attention' })
      .jpeg({ quality: 84 })
      .toBuffer()
    cached = { file, uri: `data:image/jpeg;base64,${buf.toString('base64')}` }
    return cached.uri
  } catch {
    return null
  }
}

export async function GET(req: Request) {
  const u = new URL(req.url)
  const t = (u.searchParams.get('t') ?? '').slice(0, OG_TITLE_MAX)
  const lp = u.searchParams.get('l')
  const l = lp === 'en' || lp === 'fr' ? lp : 'es'
  if (!t || !ogSignatureValid(t, l, u.searchParams.get('s'))) return new Response('Not found', { status: 404 })

  const [regular, bold, img] = await Promise.all([font(500), font(800), photo()])
  const size = t.length > 70 ? 52 : t.length > 45 ? 60 : 68

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: PAPER, fontFamily: 'Manrope', color: INK }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 56px 56px 72px', flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 999,
                background: INK,
                border: `4px solid ${ACCENT}`,
                color: PAPER,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 22,
                fontWeight: 800,
              }}
            >
              YK
            </div>
            <div style={{ fontSize: 26, fontWeight: 800 }}>Youssef El Karmi</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div style={{ width: 72, height: 6, borderRadius: 6, background: ACCENT }} />
            <div style={{ fontSize: size, fontWeight: 800, lineHeight: 1.08, letterSpacing: -1.5 }}>{t}</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 24, fontWeight: 500, color: '#55555c' }}>
            <span>{ROLE[l]}</span>
            <span style={{ color: ACCENT, fontWeight: 800 }}>youssefelkarmi.tech</span>
          </div>
        </div>
        {img ? (
          <div style={{ display: 'flex', position: 'relative', width: 380, height: 630, padding: '56px 56px 56px 0' }}>
            <div style={{ position: 'absolute', left: 28, top: 96, width: 300, height: 478, borderRadius: '999px 999px 28px 28px', background: ACCENT }} />
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            <img
              src={img}
              width={300}
              height={478}
              style={{ position: 'absolute', left: 0, top: 70, width: 300, height: 478, borderRadius: '999px 999px 28px 28px', objectFit: 'cover' }}
            />
          </div>
        ) : null}
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Manrope', data: regular, weight: 500, style: 'normal' },
        { name: 'Manrope', data: bold, weight: 800, style: 'normal' },
      ],
      headers: { 'Cache-Control': 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400' },
    },
  )
}
