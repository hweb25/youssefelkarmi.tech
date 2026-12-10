import type { ReactNode } from 'react'

/**
 * Hand-built section illustrations in the site's three colours (ink, paper, accent),
 * framed in the same arch as the portrait. Pure SVG: no requests, crisp on any screen,
 * and they follow light/dark mode through CSS variables.
 */
export type ArtKind = 'experience' | 'services' | 'contact' | 'blog' | 'product' | 'seo' | 'ecommerce' | 'web' | 'shop'

const LABEL: Record<ArtKind, { es: string; en: string }> = {
  experience: { es: 'Ilustración: una trayectoria que asciende por etapas', en: 'Illustration: a career path rising step by step' },
  services: { es: 'Ilustración: módulos que encajan como un sistema', en: 'Illustration: modules fitting together as one system' },
  contact: { es: 'Ilustración: una conversación entre dos personas', en: 'Illustration: a conversation between two people' },
  blog: { es: 'Ilustración: páginas y notas de un artículo', en: 'Illustration: pages and notes of an article' },
  product: { es: 'Ilustración: un tablero de producto con tarjetas priorizadas', en: 'Illustration: a product board with prioritised cards' },
  seo: { es: 'Ilustración: una lupa sobre una gráfica de crecimiento orgánico', en: 'Illustration: a magnifier over an organic growth chart' },
  ecommerce: { es: 'Ilustración: una bolsa de compra con un sello de lealtad', en: 'Illustration: a shopping bag with a loyalty badge' },
  web: { es: 'Ilustración: una ventana de navegador conectada a una red de IA', en: 'Illustration: a browser window linked to an AI network' },
  shop: { es: 'Ilustración: un paquete listo para enviar', en: 'Illustration: a parcel ready to ship' },
}

const Dots = () => (
  <g className="art-faint">
    {Array.from({ length: 6 }).map((_, r) =>
      Array.from({ length: 5 }).map((__, c) => <circle key={`${r}-${c}`} cx={52 + c * 22} cy={60 + r * 22} r={2.2} />),
    )}
  </g>
)

const ART: Record<ArtKind, ReactNode> = {
  experience: (
    <>
      <circle className="art-soft" cx="292" cy="132" r="74" />
      <Dots />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} className={i === 4 ? 'art-acc' : 'art-ink'} x={56 + i * 62} y={392 - i * 54} width="46" height={46 + i * 54} rx="10" opacity={i === 4 ? 1 : 0.14 + i * 0.13} />
      ))}
      <path className="art-line" d="M79 372 L141 318 L203 264 L265 210 L327 150" />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} className={i === 4 ? 'art-paper art-stroke' : 'art-acc'} cx={79 + i * 62} cy={372 - i * 54 - (i === 4 ? 6 : 0)} r={i === 4 ? 13 : 7} />
      ))}
    </>
  ),
  services: (
    <>
      <Dots />
      <rect className="art-ink" x="70" y="120" width="124" height="124" rx="22" opacity="0.9" />
      <circle className="art-paper" cx="132" cy="182" r="34" />
      <rect className="art-acc" x="206" y="120" width="124" height="124" rx="22" />
      <path className="art-paper" d="M226 224 L268 144 L310 224 Z" />
      <rect className="art-soft" x="70" y="256" width="124" height="124" rx="22" />
      <path className="art-ink" d="M70 380 A124 124 0 0 1 194 256 L194 380 Z" opacity="0.85" />
      <rect className="art-ink" x="206" y="256" width="124" height="124" rx="22" opacity="0.12" />
      {[0, 1, 2].map((i) => (
        <rect key={i} className="art-acc" x="226" y={280 + i * 28} width={84 - i * 22} height="12" rx="6" />
      ))}
    </>
  ),
  contact: (
    <>
      <circle className="art-soft" cx="110" cy="390" r="80" />
      <Dots />
      <path className="art-ink" d="M70 140 h200 a28 28 0 0 1 28 28 v96 a28 28 0 0 1 -28 28 h-120 l-46 40 v-40 h-34 a28 28 0 0 1 -28 -28 v-96 a28 28 0 0 1 28 -28 Z" opacity="0.92" />
      {[0, 1, 2].map((i) => (
        <rect key={i} className="art-paper" x="96" y={180 + i * 28} width={[150, 120, 80][i]} height="12" rx="6" opacity="0.9" />
      ))}
      <path className="art-acc" d="M150 286 h160 a26 26 0 0 1 26 26 v70 a26 26 0 0 1 -26 26 h-24 v36 l-42 -36 h-94 a26 26 0 0 1 -26 -26 v-70 a26 26 0 0 1 26 -26 Z" />
      {[0, 1, 2].map((i) => (
        <circle key={i} className="art-paper" cx={204 + i * 28} cy="347" r="8" />
      ))}
    </>
  ),
  blog: (
    <>
      <circle className="art-soft" cx="300" cy="120" r="70" />
      <Dots />
      <rect className="art-ink" x="96" y="150" width="200" height="260" rx="20" opacity="0.1" transform="rotate(-8 196 280)" />
      <rect className="art-acc" x="104" y="138" width="200" height="260" rx="20" opacity="0.35" transform="rotate(4 204 268)" />
      <rect className="art-paper art-stroke" x="100" y="130" width="200" height="260" rx="20" />
      <rect className="art-acc" x="126" y="160" width="96" height="14" rx="7" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} className="art-ink" x="126" y={196 + i * 24} width={[148, 132, 148, 104, 140, 80][i]} height="9" rx="4.5" opacity="0.55" />
      ))}
      <path className="art-line" d="M220 360 C250 330 270 380 300 340 S350 300 330 270" />
      <circle className="art-acc" cx="330" cy="270" r="9" />
    </>
  ),
  product: (
    <>
      <Dots />
      <circle className="art-soft" cx="310" cy="400" r="70" />
      {[0, 1, 2].map((c) => (
        <g key={c}>
          <rect className="art-ink" x={62 + c * 98} y="118" width="84" height="290" rx="16" opacity="0.08" />
          <rect className="art-ink" x={74 + c * 98} y="132" width="60" height="8" rx="4" opacity="0.5" />
          {Array.from({ length: [3, 2, 1][c] }).map((_, r) => (
            <rect key={r} className="art-ink" x={72 + c * 98} y={156 + r * 62} width="64" height="50" rx="10" opacity={0.22 + r * 0.1} />
          ))}
        </g>
      ))}
      <g transform="rotate(-7 225 300)">
        <rect className="art-acc" x="176" y="256" width="104" height="74" rx="14" />
        <rect className="art-paper" x="192" y="276" width="64" height="9" rx="4.5" />
        <rect className="art-paper" x="192" y="296" width="40" height="9" rx="4.5" opacity="0.8" />
      </g>
    </>
  ),
  seo: (
    <>
      <Dots />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} className="art-ink" x={70 + i * 52} y={400 - (60 + i * 46)} width="36" height={60 + i * 46} rx="9" opacity={0.12 + i * 0.1} />
      ))}
      <path className="art-line" d="M88 330 C150 300 170 260 230 220 S320 140 330 120" />
      <circle className="art-paper art-stroke-thick" cx="214" cy="210" r="76" opacity="0.92" />
      <circle className="art-soft" cx="214" cy="210" r="58" />
      <rect className="art-acc" x="268" y="262" width="30" height="96" rx="15" transform="rotate(-45 283 310)" />
      <circle className="art-acc" cx="330" cy="120" r="10" />
    </>
  ),
  ecommerce: (
    <>
      <circle className="art-soft" cx="110" cy="130" r="64" />
      <Dots />
      <path className="art-line" d="M158 200 v-30 a42 42 0 0 1 84 0 v30" />
      <path className="art-ink" d="M110 196 h180 l18 214 h-216 Z" opacity="0.92" />
      <rect className="art-acc" x="146" y="250" width="108" height="10" rx="5" opacity="0.9" />
      <rect className="art-paper" x="146" y="274" width="70" height="10" rx="5" opacity="0.5" />
      <circle className="art-acc" cx="300" cy="380" r="50" />
      <path className="art-paper" d="M300 352 l8.5 17.2 19 2.8 -13.7 13.4 3.2 18.9 -17 -8.9 -17 8.9 3.2 -18.9 -13.7 -13.4 19 -2.8 Z" />
      <circle className="art-ink" cx="96" cy="430" r="6" opacity="0.4" />
      <circle className="art-ink" cx="74" cy="404" r="4" opacity="0.3" />
    </>
  ),
  web: (
    <>
      <Dots />
      <rect className="art-ink" x="62" y="128" width="250" height="190" rx="18" opacity="0.92" />
      <rect className="art-paper" x="62" y="160" width="250" height="158" rx="0" opacity="0.08" />
      {[0, 1, 2].map((i) => (
        <circle key={i} className="art-paper" cx={84 + i * 16} cy="144" r="5" opacity="0.7" />
      ))}
      <path className="art-line-paper" d="M140 210 l-30 28 30 28 M234 210 l30 28 -30 28 M200 200 l-26 76" />
      <path className="art-line" d="M300 300 L250 390 M300 300 L350 380 M250 390 L350 380 M300 300 L340 250" />
      <circle className="art-acc" cx="300" cy="300" r="16" />
      <circle className="art-acc" cx="250" cy="390" r="11" />
      <circle className="art-acc" cx="350" cy="380" r="13" />
      <circle className="art-soft" cx="340" cy="250" r="10" />
    </>
  ),
  shop: (
    <>
      <circle className="art-soft" cx="290" cy="130" r="70" />
      <Dots />
      <path className="art-ink" d="M100 220 l100 -46 100 46 -100 46 Z" opacity="0.35" />
      <path className="art-ink" d="M100 220 v130 l100 50 v-134 Z" opacity="0.9" />
      <path className="art-acc" d="M300 220 v130 l-100 50 v-134 Z" />
      <path className="art-paper" d="M144 200 l100 46 v40 l-16 -8 v-28 l-100 -46 Z" opacity="0.85" />
    </>
  ),
}

export function SectionArt({ kind, locale }: { kind: ArtKind; locale: 'es' | 'en' }) {
  return (
    <div className="portrait portrait--about art">
      <span className="portrait__blob" />
      <div className="portrait__img art__frame">
        <svg viewBox="0 0 400 500" role="img" aria-label={LABEL[kind][locale]} preserveAspectRatio="xMidYMid slice">
          <rect className="art-bg" width="400" height="500" />
          {ART[kind]}
        </svg>
      </div>
    </div>
  )
}
