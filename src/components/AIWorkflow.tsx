import Link from 'next/link'

import { href, type Locale } from '@/lib/i18n'

import './workflow.css'

type Copy = {
  kicker: string
  title: string
  lead: string
  touch: [string, string, string, string]
  mkt: string
  sources: string[]
  pay: string
  store: string
  chips: [string, string, string]
  ai: string
  systems: [string, string][]
  loop: string
  cta: string
}

const COPY: Record<Locale, Copy> = {
  es: {
    kicker: 'Cómo trabajo',
    title: 'Un e-commerce con IA, de punta a punta',
    lead: 'Cada canal, cada pedido y cada cliente, conectados.',
    touch: ['Web', 'App', 'Tienda', 'WhatsApp'],
    mkt: 'Marketing',
    sources: ['SEO', 'GEO', 'Redes sociales', 'Email', 'Puerta a puerta', 'Chat con IA', 'Call center'],
    pay: 'Pagos',
    store: 'Tienda en línea',
    chips: ['Catálogo', 'Carrito', 'Checkout'],
    ai: 'IA',
    systems: [['ERP', 'inventario'], ['CRM', 'clientes'], ['Datos', 'BigQuery'], ['Lealtad', 'Braze']],
    loop: 'Cada compra mejora el siguiente ciclo',
    cta: 'Ver servicio de e-commerce y CRM',
  },
  en: {
    kicker: 'How I work',
    title: 'AI-powered e-commerce, end to end',
    lead: 'Every channel, every order and every customer, connected.',
    touch: ['Web', 'App', 'Store', 'WhatsApp'],
    mkt: 'Marketing',
    sources: ['SEO', 'GEO', 'Social media', 'Email', 'Door to door', 'AI chat', 'Call center'],
    pay: 'Payments',
    store: 'Online store',
    chips: ['Catalog', 'Cart', 'Checkout'],
    ai: 'AI',
    systems: [['ERP', 'inventory'], ['CRM', 'customers'], ['Data', 'BigQuery'], ['Loyalty', 'Braze']],
    loop: 'Every purchase improves the next cycle',
    cta: 'See the e-commerce & CRM service',
  },
  fr: {
    kicker: 'Ma méthode',
    title: 'Un e-commerce propulsé par l’IA, de bout en bout',
    lead: 'Chaque canal, chaque commande et chaque client, connectés.',
    touch: ['Web', 'App', 'Magasin', 'WhatsApp'],
    mkt: 'Marketing',
    sources: ['SEO', 'GEO', 'Réseaux sociaux', 'E-mail', 'Porte-à-porte', 'Chat IA', 'Centre d’appels'],
    pay: 'Paiements',
    store: 'Boutique en ligne',
    chips: ['Catalogue', 'Panier', 'Paiement'],
    ai: 'IA',
    systems: [['ERP', 'stocks'], ['CRM', 'clients'], ['Données', 'BigQuery'], ['Fidélité', 'Braze']],
    loop: 'Chaque achat améliore le cycle suivant',
    cta: 'Voir le service e-commerce et CRM',
  },
}

type Pill = { x: number; y: number; w: number; h: number; label: string; sub?: string; d: number; sm?: boolean }
type Flow = { id: string; d: string; n: number; dur: number; back?: boolean; delay?: number; loop?: boolean }
type Layout = {
  key: 'd' | 'm'
  w: number
  h: number
  pills: Pill[]
  systems: Pill[]
  store: { x: number; y: number; w: number; h: number; chipsY: number; chipX: number[]; chipW: number }
  orb: { x: number; y: number; r: number }
  flows: Flow[]
  loopLabel: { x: number; y: number }
  group: { x: number; y: number }
}

/** Desktop: touchpoints on top, the store in the middle, the AI core under it and the systems below. */
function desktop(c: Copy): Layout {
  const tx = [330, 510, 690, 870]
  const sx = [240, 480, 720, 960]
  const entry = [500, 566, 634, 700]
  return {
    key: 'd',
    w: 1200,
    h: 680,
    pills: [
      ...c.touch.map((label, i) => ({ x: tx[i], y: 64, w: 132, h: 46, label, d: i })),
      ...c.sources.map((label, i) => ({ x: 118, y: 124 + i * 50, w: 164, h: 36, label, d: 1 + i * 0.5, sm: true })),
      { x: 1050, y: 250, w: 150, h: 50, label: c.pay, d: 5 },
    ],
    systems: c.systems.map(([label, sub], i) => ({ x: sx[i], y: 586, w: 180, h: 74, label, sub, d: 8 + i })),
    store: { x: 400, y: 192, w: 400, h: 116, chipsY: 272, chipX: [486, 600, 714], chipW: 100 },
    orb: { x: 600, y: 410, r: 46 },
    flows: [
      ...c.sources.map((_, i) => { const y = 124 + i * 50, e = 214 + i * 12; return { id: `m${i}`, d: `M200 ${y} C300 ${y} 320 ${e} 400 ${e}`, n: 1, dur: 2.4, delay: i * 0.35 } }),
      ...tx.map((x, i) => ({ id: `t${i}`, d: `M${x} 87 C${x} 150 ${entry[i]} 140 ${entry[i]} 192`, n: 1, dur: 2.2, delay: i * 0.45 })),
      { id: 'pay', d: 'M800 243 H975', n: 1, dur: 1.8 },
      { id: 'pay2', d: 'M800 257 H975', n: 1, dur: 1.8, back: true, delay: 0.9 },
      { id: 'core', d: 'M600 308 V364', n: 2, dur: 1.4 },
      ...sx.map((x, i) => ({ id: `s${i}`, d: `M600 456 C600 520 ${x} 500 ${x} 549`, n: 1, dur: 2, delay: 0.3 + i * 0.35 })),
      { id: 'loop', d: 'M1050 586 H1112 Q1148 586 1148 550 V100 Q1148 64 1112 64 H936', n: 3, dur: 6, loop: true },
    ],
    loopLabel: { x: 600, y: 662 },
    group: { x: 118, y: 88 },
  }
}

/** Mobile: the same system, stacked vertically so labels stay readable. */
function mobile(c: Copy): Layout {
  const col = [108, 292]
  const D = 128 // room for the marketing sources on top
  // By source index: SEO, GEO and email (short) share the first row; the longer labels get wide chips.
  const src: [number, number, number][] = [[70, 60, 112], [200, 60, 112], [108, 104, 168], [330, 60, 112], [292, 104, 168], [108, 148, 168], [292, 148, 168]]
  return {
    key: 'm',
    w: 400,
    h: 860 + D - 40,
    pills: [
      ...c.sources.map((label, i) => ({ x: src[i][0], y: src[i][1], w: src[i][2], h: 32, label, d: i * 0.4, sm: true })),
      ...c.touch.map((label, i) => ({ x: col[i % 2], y: (i < 2 ? 130 : 186) + D - 40, w: 150, h: 42, label, d: 3 + i })),
      { x: 300, y: 470 + D - 40, w: 130, h: 44, label: c.pay, d: 6 },
    ],
    systems: c.systems.map(([label, sub], i) => ({ x: col[i % 2], y: (i < 2 ? 640 : 726) + D - 40, w: 164, h: 68, label, sub, d: 8 + i })),
    store: { x: 30, y: 250 + D - 40, w: 340, h: 116, chipsY: 330 + D - 40, chipX: [96, 200, 304], chipW: 92 },
    orb: { x: 120, y: 470 + D - 40, r: 42 },
    flows: [
      { id: 'm0', d: `M108 164 V${109 + D - 40}`, n: 1, dur: 1.6 },
      { id: 'm1', d: `M292 164 V${109 + D - 40}`, n: 1, dur: 1.6, delay: 0.8 },
      { id: 't0', d: `M108 ${207 + D - 40} V${250 + D - 40}`, n: 1, dur: 1.4, delay: 0.2 },
      { id: 't1', d: `M292 ${207 + D - 40} V${250 + D - 40}`, n: 1, dur: 1.4, delay: 0.7 },
      { id: 'core', d: `M120 ${366 + D - 40} V${428 + D - 40}`, n: 2, dur: 1.4 },
      { id: 'pay', d: `M300 ${366 + D - 40} V${448 + D - 40}`, n: 1, dur: 1.6, delay: 0.4 },
      { id: 's0', d: `M120 ${512 + D - 40} C120 ${560 + D - 40} 108 ${560 + D - 40} 108 ${606 + D - 40}`, n: 1, dur: 1.8 },
      { id: 's1', d: `M120 ${512 + D - 40} C120 ${570 + D - 40} 292 ${560 + D - 40} 292 ${606 + D - 40}`, n: 1, dur: 2, delay: 0.5 },
      { id: 's2', d: `M108 ${674 + D - 40} V${692 + D - 40}`, n: 1, dur: 1, delay: 0.9 },
      { id: 's3', d: `M292 ${674 + D - 40} V${692 + D - 40}`, n: 1, dur: 1, delay: 1.3 },
      { id: 'loop', d: `M374 ${726 + D - 40} H384 Q392 ${726 + D - 40} 392 ${718 + D - 40} V${138 + D - 40} Q392 ${130 + D - 40} 384 ${130 + D - 40} H367`, n: 3, dur: 6, loop: true },
    ],
    loopLabel: { x: 200, y: 830 + D - 40 },
    group: { x: 200, y: 30 },
  }
}

function Diagram({ l, c }: { l: Layout; c: Copy }) {
  const p = (id: string) => `wf-${l.key}-${id}`
  const s = l.store
  return (
    <svg className={`wf__svg wf__svg--${l.key}`} viewBox={`0 0 ${l.w} ${l.h}`} role="img" aria-label={c.title}>
      <defs>
        <filter id={p('glow')} x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="3.2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id={p('orb')} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#bdbdbd" />
          <stop offset="100%" stopColor="#2a2a2a" />
        </radialGradient>
        <radialGradient id={p('halo')}>
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={p('card')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c1c1c" />
          <stop offset="100%" stopColor="#0a0a0a" />
        </linearGradient>
        <linearGradient id={p('edge')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.3" />
        </linearGradient>
      </defs>

      {/* Connections: a faint rail plus a moving dash, then data packets travelling along it. */}
      {l.flows.map((f) => (
        <g key={f.id}>
          <path id={p(f.id)} d={f.d} className={`wf__rail${f.loop ? ' wf__rail--loop' : ''}`} />
          <path d={f.d} className={`wf__dash${f.back ? ' wf__dash--back' : ''}`} />
          {Array.from({ length: f.n }, (_, k) => (
            <circle key={k} r={f.loop ? 2.4 : 3.2} className="wf__pkt" opacity="0" filter={`url(#${p('glow')})`}>
              {/* Hidden until its first run starts, so it never sits at the SVG origin. */}
              <set attributeName="opacity" to="1" begin={`${(f.delay ?? 0) + (k * f.dur) / f.n}s`} />
              <animateMotion
                dur={`${f.dur}s`}
                begin={`${(f.delay ?? 0) + (k * f.dur) / f.n}s`}
                repeatCount="indefinite"
                rotate="auto"
                {...(f.back ? { keyPoints: '1;0', keyTimes: '0;1', calcMode: 'linear' } : {})}
              >
                <mpath href={`#${p(f.id)}`} />
              </animateMotion>
            </circle>
          ))}
        </g>
      ))}

      {/* Touchpoints, traffic and payments */}
      {l.pills.map((n) => (
        <g key={n.label} className="wf__node" style={{ ['--d' as string]: n.d }}>
          <rect x={n.x - n.w / 2} y={n.y - n.h / 2} width={n.w} height={n.h} rx={n.h / 2} className="wf__pill" />
          <circle cx={n.x - n.w / 2 + (n.sm ? 15 : 20)} cy={n.y} r={n.sm ? 2.8 : 3.5} className="wf__led" />
          <text x={n.x + (n.sm ? 6 : 8)} y={n.y + (n.sm ? 4.5 : 5)} textAnchor="middle" className={`wf__label${n.sm ? ' wf__label--sm' : ''}`}>
            {n.label}
          </text>
        </g>
      ))}

      {/* The store: the heart of the commerce flow */}
      <g className="wf__node wf__store" style={{ ['--d' as string]: 6 }}>
        <rect x={s.x - 8} y={s.y - 8} width={s.w + 16} height={s.h + 16} rx="30" className="wf__store-glow" />
        <rect x={s.x} y={s.y} width={s.w} height={s.h} rx="24" fill={`url(#${p('card')})`} />
        <rect x={s.x + 0.75} y={s.y + 0.75} width={s.w - 1.5} height={s.h - 1.5} rx="23.5" fill="none" stroke={`url(#${p('edge')})`} strokeWidth="1.5" />
        <g transform={`translate(${s.x + 22} ${s.y + 22})`} className="wf__dots">
          <circle cx="0" cy="0" r="3.5" />
          <circle cx="12" cy="0" r="3.5" />
          <circle cx="24" cy="0" r="3.5" />
        </g>
        <text x={s.x + s.w / 2} y={s.y + 44} textAnchor="middle" className="wf__title">
          {c.store}
        </text>
        {c.chips.map((chip, i) => (
          <g key={chip} className="wf__chip" style={{ ['--c' as string]: i }}>
            <rect x={s.chipX[i] - s.chipW / 2} y={s.chipsY - 16} width={s.chipW} height="32" rx="16" />
            <text x={s.chipX[i]} y={s.chipsY + 5} textAnchor="middle">
              {chip}
            </text>
          </g>
        ))}
      </g>

      {/* AI core */}
      <g className="wf__node wf__orb" style={{ ['--d' as string]: 7 }}>
        <circle cx={l.orb.x} cy={l.orb.y} r={l.orb.r * 2.4} fill={`url(#${p('halo')})`} className="wf__halo" />
        <g className="wf__ring" style={{ transformOrigin: `${l.orb.x}px ${l.orb.y}px` }}>
          <circle cx={l.orb.x} cy={l.orb.y} r={l.orb.r + 18} className="wf__ring-a" />
        </g>
        <g className="wf__ring wf__ring--rev" style={{ transformOrigin: `${l.orb.x}px ${l.orb.y}px` }}>
          <circle cx={l.orb.x} cy={l.orb.y} r={l.orb.r + 30} className="wf__ring-b" />
          <circle cx={l.orb.x + l.orb.r + 30} cy={l.orb.y} r="3" className="wf__sat" />
        </g>
        <circle cx={l.orb.x} cy={l.orb.y} r={l.orb.r} fill={`url(#${p('orb')})`} />
        <circle cx={l.orb.x} cy={l.orb.y} r={l.orb.r} className="wf__orb-edge" />
        <text x={l.orb.x} y={l.orb.y + 9} textAnchor="middle" className="wf__ai">
          {c.ai}
        </text>
      </g>

      {/* Systems */}
      {l.systems.map((n) => (
        <g key={n.label} className="wf__node" style={{ ['--d' as string]: n.d }}>
          <rect x={n.x - n.w / 2} y={n.y - n.h / 2} width={n.w} height={n.h} rx="18" className="wf__sys" />
          <rect x={n.x - n.w / 2} y={n.y - n.h / 2} width={n.w} height="3" rx="1.5" className="wf__sys-bar" />
          <text x={n.x} y={n.y + 1} textAnchor="middle" className="wf__label wf__label--lg">
            {n.label}
          </text>
          <text x={n.x} y={n.y + 22} textAnchor="middle" className="wf__sub">
            {n.sub}
          </text>
        </g>
      ))}

      <text x={l.group.x} y={l.group.y} textAnchor="middle" className="wf__group">
        {c.mkt}
      </text>

      <text x={l.loopLabel.x} y={l.loopLabel.y} textAnchor="middle" className="wf__loop">
        ↺ {c.loop}
      </text>
    </svg>
  )
}

/** Home-page diagram: an animated e-commerce architecture (SVG, so it stays sharp and translatable). */
export function AIWorkflow({ locale }: { locale: Locale }) {
  const c = COPY[locale]
  return (
    <section className="wf" aria-labelledby="wf-title">
      <div className="wf__bg" aria-hidden="true" />
      <div className="wrap wf__inner">
        <header className="wf__head">
          <p className="wf__kicker">{c.kicker}</p>
          <h2 id="wf-title">{c.title}</h2>
          <p className="wf__lead">{c.lead}</p>
        </header>

        <div className="wf__stage">
          <Diagram l={desktop(c)} c={c} />
          <Diagram l={mobile(c)} c={c} />
        </div>

        <footer className="wf__foot">
          <Link className="wf__cta" href={href(locale, `/services/${({ es: 'ecommerce-y-crm', en: 'ecommerce-and-crm', fr: 'e-commerce-et-crm' } as const)[locale]}`)}>
            {c.cta} <span aria-hidden="true">→</span>
          </Link>
        </footer>
      </div>
    </section>
  )
}
