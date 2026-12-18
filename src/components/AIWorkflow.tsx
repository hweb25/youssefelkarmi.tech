import Link from 'next/link'

import { href, type Locale } from '@/lib/i18n'

import './workflow.css'

type Stage = { name: string; text: string; tools: string[]; ai: string; icon: string }

const ICONS = {
  attract: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.35-4.35',
  convert: 'M6 6h15l-1.5 9h-12zM6 6 5 3H2M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM18 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  operate: 'M3 7l9-4 9 4-9 4-9-4zM3 7v10l9 4 9-4V7M12 11v10',
  unify: 'M12 3c4.97 0 9 1.34 9 3s-4.03 3-9 3-9-1.34-9-3 4.03-3 9-3zM3 6v6c0 1.66 4.03 3 9 3s9-1.34 9-3V6M3 12v6c0 1.66 4.03 3 9 3s9-1.34 9-3v-6',
  retain: 'M12 21s-7-4.35-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.65-9.5 9-9.5 9z',
}

const COPY: Record<Locale, { kicker: string; title: string; lead: string; ai: string; loop: string; proof: string; cta: string; stages: Stage[] }> = {
  es: {
    kicker: 'Cómo trabajo',
    title: 'Un e-commerce con IA, de punta a punta',
    lead: 'Cada etapa del negocio digital conectada a la siguiente, con una capa de IA que aprende de los datos y mejora el ciclo completo.',
    ai: 'Capa de IA',
    loop: 'Los datos de cada compra alimentan el siguiente ciclo',
    proof: 'Aplicado en un retailer global de belleza (lealtad con Braze y BigQuery), un grupo global de alimentos (2 tiendas en EE. UU.) y un retailer de autopartes (ERP y catálogo por VIN).',
    cta: 'Ver servicio de e-commerce y CRM',
    stages: [
      { name: 'Atraer', text: 'Tráfico orgánico que llega con intención.', tools: ['SEO', 'GEO', 'Contenido'], ai: 'Contenido que Google y ChatGPT citan', icon: ICONS.attract },
      { name: 'Convertir', text: 'Catálogo, búsqueda y checkout sin fricción.', tools: ['Shopify', 'SFCC', 'CRO'], ai: 'Búsqueda y recomendaciones', icon: ICONS.convert },
      { name: 'Operar', text: 'Pedidos, inventario y tiendas en sincronía.', tools: ['ERP', 'POS', 'APIs'], ai: 'Pronóstico de demanda', icon: ICONS.operate },
      { name: 'Unificar', text: 'Una sola vista de cada cliente.', tools: ['BigQuery', 'CRM', 'GA4'], ai: 'Segmentos predictivos', icon: ICONS.unify },
      { name: 'Fidelizar', text: 'Lealtad y mensajes en cada canal.', tools: ['Braze', 'Lealtad', 'App'], ai: 'Mensajes personalizados', icon: ICONS.retain },
    ],
  },
  en: {
    kicker: 'How I work',
    title: 'AI-powered e-commerce, end to end',
    lead: 'Every stage of the digital business connected to the next, with an AI layer that learns from the data and improves the whole cycle.',
    ai: 'AI layer',
    loop: 'Data from every purchase feeds the next cycle',
    proof: 'Applied at a global beauty retailer (loyalty with Braze and BigQuery), a global food group (2 US stores) and an auto parts retailer (ERP and VIN catalog).',
    cta: 'See the e-commerce & CRM service',
    stages: [
      { name: 'Attract', text: 'Organic traffic that arrives with intent.', tools: ['SEO', 'GEO', 'Content'], ai: 'Content Google and ChatGPT cite', icon: ICONS.attract },
      { name: 'Convert', text: 'Catalog, search and frictionless checkout.', tools: ['Shopify', 'SFCC', 'CRO'], ai: 'Search and recommendations', icon: ICONS.convert },
      { name: 'Operate', text: 'Orders, inventory and stores in sync.', tools: ['ERP', 'POS', 'APIs'], ai: 'Demand forecasting', icon: ICONS.operate },
      { name: 'Unify', text: 'One view of every customer.', tools: ['BigQuery', 'CRM', 'GA4'], ai: 'Predictive segments', icon: ICONS.unify },
      { name: 'Retain', text: 'Loyalty and messages on every channel.', tools: ['Braze', 'Loyalty', 'App'], ai: 'Personalised messages', icon: ICONS.retain },
    ],
  },
  fr: {
    kicker: 'Ma méthode',
    title: 'Un e-commerce propulsé par l’IA, de bout en bout',
    lead: 'Chaque étape de l’activité digitale reliée à la suivante, avec une couche d’IA qui apprend des données et améliore tout le cycle.',
    ai: 'Couche IA',
    loop: 'Les données de chaque achat alimentent le cycle suivant',
    proof: 'Appliqué chez un distributeur mondial de beauté (fidélité avec Braze et BigQuery), un groupe alimentaire mondial (2 boutiques aux États-Unis) et un distributeur de pièces auto (ERP et catalogue par VIN).',
    cta: 'Voir le service e-commerce et CRM',
    stages: [
      { name: 'Attirer', text: 'Un trafic organique qui arrive avec une intention.', tools: ['SEO', 'GEO', 'Contenu'], ai: 'Du contenu cité par Google et ChatGPT', icon: ICONS.attract },
      { name: 'Convertir', text: 'Catalogue, recherche et paiement sans friction.', tools: ['Shopify', 'SFCC', 'CRO'], ai: 'Recherche et recommandations', icon: ICONS.convert },
      { name: 'Opérer', text: 'Commandes, stocks et magasins synchronisés.', tools: ['ERP', 'POS', 'API'], ai: 'Prévision de la demande', icon: ICONS.operate },
      { name: 'Unifier', text: 'Une seule vue de chaque client.', tools: ['BigQuery', 'CRM', 'GA4'], ai: 'Segments prédictifs', icon: ICONS.unify },
      { name: 'Fidéliser', text: 'Fidélité et messages sur chaque canal.', tools: ['Braze', 'Fidélité', 'App'], ai: 'Messages personnalisés', icon: ICONS.retain },
    ],
  },
}

const Svg = ({ d, size = 22 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
)

/** Home-page diagram: the e-commerce cycle with an AI layer underneath (HTML, so it stays sharp and translatable). */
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

        <div className="wf__diagram">
        <div className="wf__layer" aria-hidden="true">
          <span>{c.ai}</span>
        </div>
        <ol className="wf__flow">
          {c.stages.map((s, i) => (
            <li key={s.name} className="wf__stage" style={{ ['--i' as string]: i }}>
              <div className="wf__card">
                <div className="wf__top">
                  <span className="wf__icon">
                    <Svg d={s.icon} />
                  </span>
                  <span className="wf__num">0{i + 1}</span>
                </div>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
                <ul className="wf__tools">
                  {s.tools.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <span className="wf__drop" aria-hidden="true" />
              <div className="wf__ai">
                <span className="wf__spark" aria-hidden="true">
                  <Svg d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" size={14} />
                </span>
                {s.ai}
              </div>
            </li>
          ))}
        </ol>
        </div>

        <div className="wf__loop">
          <svg viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
            <path className="wf__loop-path" d="M985 4 V30 Q985 50 965 50 H35 Q15 50 15 30 V4" />
          </svg>
          <p>
            <span aria-hidden="true">↺</span> {c.loop}
          </p>
        </div>

        <footer className="wf__foot">
          <p>{c.proof}</p>
          <Link className="wf__cta" href={href(locale, `/services/${({ es: 'ecommerce-y-crm', en: 'ecommerce-and-crm', fr: 'e-commerce-et-crm' } as const)[locale]}`)}>
            {c.cta} <span aria-hidden="true">→</span>
          </Link>
        </footer>
      </div>
    </section>
  )
}
