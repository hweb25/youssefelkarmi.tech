import Link from 'next/link'

import { href, type Locale } from '@/lib/i18n'

import { EMBLEMS, SCENES } from './workflow-art'
import './workflow.css'

type Copy = {
  kicker: string
  title: string
  lead: string
  mkt: string
  sources: string[]
  phases: [string, string, string]
  stages: [string, string][]
  ai: string
  loop: string
  cta: string
}

/* Fifteen stages, in order: the path an order follows from the first click to the next purchase. */
const COPY: Record<Locale, Copy> = {
  es: {
    kicker: 'Cómo trabajo',
    title: 'El ciclo completo de un e\u2011commerce',
    lead: 'Del primer clic a la siguiente compra, conectado y con IA.',
    mkt: 'Fuentes',
    sources: ['SEO', 'GEO', 'Redes sociales', 'Email', 'Puerta a puerta', 'Chat con IA', 'Call center'],
    phases: ['Atraer y vender', 'Operar', 'Fidelizar'],
    stages: [
      ['Marketing', 'campañas'], ['Visita', 'GA4'], ['Producto', 'catálogo'], ['Carrito', 'CRO'], ['Pago', 'checkout'],
      ['Pedido', 'OMS'], ['ERP', 'NetSuite'], ['Fulfillment', 'picking y empaque'], ['Envío', 'paquetería'], ['Entrega', 'rastreo'],
      ['Atención', 'soporte y devoluciones'], ['CRM', 'cliente 360 · BigQuery'], ['Lealtad', 'puntos'], ['Mensajes', 'Braze'], ['Recompra', 'LTV'],
    ],
    ai: 'IA en cada etapa',
    loop: 'Cada compra alimenta el siguiente ciclo',
    cta: 'Ver servicio de e-commerce y CRM',
  },
  en: {
    kicker: 'How I work',
    title: 'The complete e\u2011commerce cycle',
    lead: 'From the first click to the next purchase, connected and AI-powered.',
    mkt: 'Sources',
    sources: ['SEO', 'GEO', 'Social media', 'Email', 'Door to door', 'AI chat', 'Call center'],
    phases: ['Attract & sell', 'Operate', 'Retain'],
    stages: [
      ['Marketing', 'campaigns'], ['Visit', 'GA4'], ['Product', 'catalog'], ['Cart', 'CRO'], ['Payment', 'checkout'],
      ['Order', 'OMS'], ['ERP', 'NetSuite'], ['Fulfillment', 'pick & pack'], ['Shipping', 'carrier'], ['Delivery', 'tracking'],
      ['Support', 'service & returns'], ['CRM', 'customer 360 · BigQuery'], ['Loyalty', 'points'], ['Messages', 'Braze'], ['Repeat', 'LTV'],
    ],
    ai: 'AI at every stage',
    loop: 'Every purchase feeds the next cycle',
    cta: 'See the e-commerce & CRM service',
  },
  fr: {
    kicker: 'Ma méthode',
    title: 'Le cycle complet d’un e\u2011commerce',
    lead: 'Du premier clic au prochain achat, connecté et propulsé par l’IA.',
    mkt: 'Sources',
    sources: ['SEO', 'GEO', 'Réseaux sociaux', 'E-mail', 'Porte-à-porte', 'Chat IA', 'Centre d’appels'],
    phases: ['Attirer et vendre', 'Opérer', 'Fidéliser'],
    stages: [
      ['Marketing', 'campagnes'], ['Visite', 'GA4'], ['Produit', 'catalogue'], ['Panier', 'CRO'], ['Paiement', 'checkout'],
      ['Commande', 'OMS'], ['ERP', 'NetSuite'], ['Fulfillment', 'préparation'], ['Expédition', 'transporteur'], ['Livraison', 'suivi'],
      ['Service client', 'SAV et retours'], ['CRM', 'client 360 · BigQuery'], ['Fidélité', 'points'], ['Messages', 'Braze'], ['Réachat', 'LTV'],
    ],
    ai: 'L’IA à chaque étape',
    loop: 'Chaque achat alimente le cycle suivant',
    cta: 'Voir le service e-commerce et CRM',
  },
}

/** Stages where AI does real work: campaigns, recommendations, demand forecast, AI chat support, personalised messages. */
const AI_STAGES = new Set([0, 2, 6, 10, 13])
const SPARK = 'M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2z'
const DUR = 18 // seconds for one full order cycle

type P = [number, number]
type Seg = { to: P; c1?: P; c2?: P }

/** Builds an SVG path and the distance along it at the end of every segment. */
function build(start: P, segs: Seg[]) {
  let d = `M${start[0]} ${start[1]}`
  let at: P = start
  let total = 0
  const ends: number[] = []
  for (const s of segs) {
    if (s.c1 && s.c2) {
      d += ` C${s.c1[0]} ${s.c1[1]} ${s.c2[0]} ${s.c2[1]} ${s.to[0]} ${s.to[1]}`
      let prev = at
      for (let k = 1; k <= 24; k++) {
        const t = k / 24
        const u = 1 - t
        const pt: P = [
          u * u * u * at[0] + 3 * u * u * t * s.c1[0] + 3 * u * t * t * s.c2[0] + t * t * t * s.to[0],
          u * u * u * at[1] + 3 * u * u * t * s.c1[1] + 3 * u * t * t * s.c2[1] + t * t * t * s.to[1],
        ]
        total += Math.hypot(pt[0] - prev[0], pt[1] - prev[1])
        prev = pt
      }
    } else {
      d += ` L${s.to[0]} ${s.to[1]}`
      total += Math.hypot(s.to[0] - at[0], s.to[1] - at[1])
    }
    ends.push(total)
    at = s.to
  }
  return { d, ends, total }
}

type Node = { x: number; y: number; seg: number } // seg: index of the segment ending at this node (-1 = start)
type Chip = { x: number; y: number; w: number }
type Layout = {
  key: 'd' | 'm'
  w: number
  h: number
  tile: number
  nodes: Node[]
  side: boolean // labels to the right of the tile (mobile) instead of under it
  path: ReturnType<typeof build>
  phases: { x: number; y: number; anchor: 'middle' | 'start'; from: number; to: number }[]
  chips: Chip[]
  feeds: string[]
  group: { x: number; y: number }
  legend: { x: number; y: number }
}

function desktop(): Layout {
  const X = [250, 450, 650, 850, 1050]
  const Y = [160, 385, 610]
  const segs: Seg[] = []
  const nodes: Node[] = [{ x: X[0], y: Y[0], seg: -1 }]
  const add = (to: P, c1?: P, c2?: P) => {
    segs.push({ to, c1, c2 })
    nodes.push({ x: to[0], y: to[1], seg: segs.length - 1 })
  }
  for (let i = 1; i < 5; i++) add([X[i], Y[0]])
  add([X[4], Y[1]], [1165, Y[0]], [1165, Y[1]])
  for (let i = 3; i >= 0; i--) add([X[i], Y[1]])
  add([X[0], Y[2]], [135, Y[1]], [135, Y[2]])
  for (let i = 1; i < 5; i++) add([X[i], Y[2]])
  // Return loop: up the right edge, across the top and back into Marketing.
  segs.push(
    { c1: [1150, Y[2]], c2: [1180, Y[2]], to: [1180, 560] },
    { to: [1180, 74] },
    { c1: [1180, 38], c2: [1180, 38], to: [1144, 38] },
    { to: [286, 38] },
    { c1: [250, 38], c2: [250, 38], to: [250, 74] },
    { to: [X[0], Y[0]] },
  )
  const chips = [0, 1, 2, 3, 4, 5, 6].map((i) => ({ x: 92, y: Y[0] + (i - 3) * 38, w: 148 }))
  return {
    key: 'd',
    w: 1200,
    h: 780,
    tile: 84,
    nodes,
    side: false,
    path: build([X[0], Y[0]], segs),
    phases: [0, 1, 2].map((p) => ({ x: 650, y: Y[p] - 80, anchor: 'middle' as const, from: p * 5, to: p * 5 + 4 })),
    chips,
    feeds: chips.map((c) => `M${c.x + c.w / 2} ${c.y} C190 ${c.y} 180 ${Y[0]} ${X[0] - 42} ${Y[0]}`),
    group: { x: 92, y: 20 },
    legend: { x: 650, y: 760 },
  }
}

function mobile(): Layout {
  const x = 62
  const y = (i: number) => 300 + i * 80 + Math.floor(i / 5) * 48
  const nodes: Node[] = [{ x, y: y(0), seg: -1 }]
  const segs: Seg[] = []
  for (let i = 1; i < 15; i++) {
    segs.push({ to: [x, y(i)] })
    nodes.push({ x, y: y(i), seg: segs.length - 1 })
  }
  const yl = y(14)
  const y0 = y(0)
  const top = y0 - 100
  segs.push(
    { c1: [x, yl + 52], c2: [x, yl + 52], to: [x + 34, yl + 52] },
    { to: [356, yl + 52] },
    { c1: [388, yl + 52], c2: [388, yl + 52], to: [388, yl + 20] },
    { to: [388, top + 32] },
    { c1: [388, top], c2: [388, top], to: [356, top] },
    { to: [x + 34, top] },
    { c1: [x, top], c2: [x, top], to: [x, top + 32] },
    { to: [x, y0] },
  )
  const chips: Chip[] = (
    [
      [70, 58, 116],
      [200, 58, 116],
      [108, 100, 172],
      [330, 58, 116],
      [292, 100, 172],
      [108, 142, 172],
      [292, 142, 172],
    ] as const
  ).map(([cx, cy, w]) => ({ x: cx, y: cy, w }))
  return {
    key: 'm',
    w: 400,
    h: yl + 130,
    tile: 60,
    nodes,
    side: true,
    path: build([x, y0], segs),
    phases: [0, 1, 2].map((p) => ({ x: x + 46, y: y(p * 5) - 48, anchor: 'start' as const, from: p * 5, to: p * 5 + 4 })),
    chips,
    feeds: [`M108 156 V${top}`, `M292 156 V${top}`],
    group: { x: 200, y: 24 },
    legend: { x: 200, y: yl + 112 },
  }
}

function Diagram({ l, c }: { l: Layout; c: Copy }) {
  const id = (k: string) => `wf-${l.key}-${k}`
  const hit = (n: Node) => (n.seg < 0 ? 0 : (l.path.ends[n.seg] / l.path.total) * DUR)
  const T = l.tile
  // Each phase title brightens while the order is travelling through its five stages.
  const phaseCss = l.phases
    .map((p, i) => {
      const a = (hit(l.nodes[p.from]) / DUR) * 100
      const b = (hit(l.nodes[p.to]) / DUR) * 100 + 4
      const on = '{opacity:1}'
      const off = '{opacity:.32}'
      return i === 0
        ? `@keyframes ${id(`ph${i}`)}{0%,${b.toFixed(1)}%${on}${(b + 3).toFixed(1)}%,97%${off}100%${on}}`
        : `@keyframes ${id(`ph${i}`)}{0%,${(a - 2).toFixed(1)}%${off}${a.toFixed(1)}%,${b.toFixed(1)}%${on}${(b + 3).toFixed(1)}%,100%${off}}`
    })
    .join('')
  return (
    <svg className={`wf__svg wf__svg--${l.key}`} viewBox={`0 0 ${l.w} ${l.h}`} role="img" aria-label={`${c.title}: ${c.stages.map((s) => s[0]).join(', ')}`}>
      <style>{phaseCss}</style>
      <defs>
        <filter id={id('glow')} x="-300%" y="-300%" width="700%" height="700%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id={id('aura')}>
          <stop offset="0%" stopColor="#fff" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id('tile')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#232323" />
          <stop offset="100%" stopColor="#0c0c0c" />
        </linearGradient>
      </defs>

      {/* Marketing sources feeding the start of the cycle */}
      <text x={l.group.x} y={l.group.y} textAnchor="middle" className="wf__group">
        {c.mkt}
      </text>
      {l.feeds.map((d, i) => (
        <g key={i}>
          <path id={id(`f${i}`)} d={d} className="wf__rail" />
          <circle r="2.4" className="wf__pkt" filter={`url(#${id('glow')})`}>
            <animateMotion dur="2.6s" begin={`${-i * 0.37}s`} repeatCount="indefinite">
              <mpath href={`#${id(`f${i}`)}`} />
            </animateMotion>
          </circle>
        </g>
      ))}
      {l.chips.map((ch, i) => {
        const Em = EMBLEMS[i]
        const ex = ch.x - ch.w / 2 + 6
        return (
          <g key={c.sources[i]}>
            <rect x={ch.x - ch.w / 2} y={ch.y - 15} width={ch.w} height="30" rx="15" className="wf__src" />
            <circle cx={ex + 9} cy={ch.y} r="11" className="wf__src-dot" />
            <g transform={`translate(${ex + 2} ${ch.y - 7}) scale(${14 / 24})`}>
              <Em />
            </g>
            <text x={ch.x + 12} y={ch.y + 4.5} textAnchor="middle" className="wf__srclabel">
              {c.sources[i]}
            </text>
          </g>
        )
      })}

      {/* The journey: rail, flowing dashes, ambient packets and the order comet */}
      <path id={id('path')} d={l.path.d} className="wf__rail wf__rail--main" />
      <path d={l.path.d} className="wf__dash" />
      {Array.from({ length: 7 }, (_, k) => (
        <circle key={`a${k}`} r="1.8" className="wf__amb">
          <animateMotion dur={`${DUR}s`} begin={`${-((k + 0.5) * DUR) / 7}s`} repeatCount="indefinite">
            <mpath href={`#${id('path')}`} />
          </animateMotion>
        </circle>
      ))}
      <g filter={`url(#${id('glow')})`}>
        {Array.from({ length: 10 }, (_, k) => (
          <circle key={`c${k}`} r={k === 0 ? 5.5 : 4.6 - k * 0.38} className="wf__comet" opacity={k === 0 ? 1 : 0.85 - k * 0.08}>
            <animateMotion dur={`${DUR}s`} begin={`${k * 0.045 - DUR}s`} repeatCount="indefinite">
              <mpath href={`#${id('path')}`} />
            </animateMotion>
          </circle>
        ))}
      </g>

      {/* Phase titles */}
      {l.phases.map((p, i) => (
        <text key={i} x={p.x} y={p.y} textAnchor={p.anchor} className="wf__phase" style={{ animation: `${id(`ph${i}`)} ${DUR}s linear infinite` }}>
          {`0${i + 1}  ·  ${c.phases[i]}`}
        </text>
      ))}

      {/* Stages: each scene lights up as the order reaches it */}
      {l.nodes.map((n, i) => {
        const [name, sub] = c.stages[i]
        const Scene = SCENES[i]
        const style = { ['--t' as string]: `${hit(n).toFixed(2)}s`, ['--dur' as string]: `${DUR}s` }
        const lx = l.side ? n.x + T / 2 + 18 : n.x
        const anchor = l.side ? 'start' : 'middle'
        const pad = T * 0.14
        return (
          <g key={name} className="wf__stagenode" style={style}>
            <circle cx={n.x} cy={n.y} r={T * 1.15} fill={`url(#${id('aura')})`} className="wf__aura" />
            <rect x={n.x - T / 2 - 5} y={n.y - T / 2 - 5} width={T + 10} height={T + 10} rx={T * 0.3 + 5} className="wf__ripple" />
            <rect x={n.x - T / 2} y={n.y - T / 2} width={T} height={T} rx={T * 0.3} fill={`url(#${id('tile')})`} className="wf__tile" />
            <g className="wf__scene" transform={`translate(${n.x - T / 2 + pad} ${n.y - T / 2 + pad}) scale(${(T - 2 * pad) / 64})`}>
              <Scene />
            </g>
            {AI_STAGES.has(i) ? (
              <g className="wf__badge">
                <circle cx={n.x + T / 2 - 3} cy={n.y - T / 2 + 3} r={T * 0.15} />
                <path d={SPARK} transform={`translate(${n.x + T / 2 - 3 - T * 0.09} ${n.y - T / 2 + 3 - T * 0.09}) scale(${(T * 0.18) / 24})`} />
              </g>
            ) : null}
            <text x={lx} y={l.side ? n.y - 1 : n.y + T / 2 + 26} textAnchor={anchor} className="wf__name">
              {name}
            </text>
            <text x={lx} y={l.side ? n.y + 17 : n.y + T / 2 + 44} textAnchor={anchor} className="wf__sub">
              {sub}
            </text>
          </g>
        )
      })}

      {l.side ? (
        <text x={l.legend.x} y={l.legend.y - 10} textAnchor="middle" className="wf__legend">
          <tspan x={l.legend.x}>{`✦ ${c.ai}`}</tspan>
          <tspan x={l.legend.x} dy="20">{`↺ ${c.loop}`}</tspan>
        </text>
      ) : (
        <text x={l.legend.x} y={l.legend.y} textAnchor="middle" className="wf__legend">
          {`✦ ${c.ai}    ·    ↺ ${c.loop}`}
        </text>
      )}
    </svg>
  )
}

/** Home-page diagram: the complete e-commerce cycle, animated (SVG, so it stays sharp and translatable). */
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
          <Diagram l={desktop()} c={c} />
          <Diagram l={mobile()} c={c} />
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
