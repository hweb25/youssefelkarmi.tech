import type { Locale } from './i18n'
import { FR_SERVICE_PAGES } from './service-pages.fr'

/**
 * Service and subservice landing pages. Every proof point comes from Youssef's CV;
 * nothing here is invented. Each page is written answer-first for AI search (GEO).
 */
type L<T = string> = Record<Locale, T>
export type Faq = { q: string; a: string }
export type PageCopy = {
  title: string // H1
  metaTitle: string
  metaDescription: string
  keywords: string[]
  answer: string // 2–3 sentence direct answer, quoted by AI engines
  forWho: string[]
  deliverables: string[]
  process: { name: string; text: string }[]
  proof: string[]
  faq: Faq[]
  /** Optional long-form sections (H2 + paragraphs) for pages that target a competitive keyword. */
  guide?: { h: string; p: string[] }[]
  /** Closing call-to-action heading; defaults to "¿Hablamos de …?". */
  cta?: string
}
export type SubService = { slug: L; copy: L<PageCopy> }
export type ServicePage = { slug: L; cmsSlug: string; copy: L<PageCopy>; subs: SubService[] }

const proof = {
  beauty: {
    es: 'Retailer global de belleza (México): Product Owner del programa de lealtad, con Braze en 5 canales y un data lake en BigQuery.',
    en: 'Global beauty retailer (Mexico): Product Owner for the loyalty programme, with 5-channel Braze and a BigQuery data lake.',
    fr: "Distributeur mondial de beauté (Mexique) : Product Owner du programme de fidélité, avec Braze sur 5 canaux et un data lake BigQuery.",
  },
  food: {
    es: 'Grupo global de alimentos: dos tiendas en línea en EE. UU. con páginas 35% más rápidas y cero defectos críticos al lanzar.',
    en: 'Global food group: two US online stores with 35% faster pages and zero critical defects at launch.',
    fr: "Groupe alimentaire mondial : deux boutiques en ligne aux États-Unis avec des pages 35 % plus rapides et zéro défaut critique au lancement.",
  },
  sprints: {
    es: 'Más de 200 elementos de backlog priorizados con MoSCoW y RICE en 43 sprints.',
    en: '200+ backlog items prioritized with MoSCoW and RICE across 43 sprints.',
    fr: "Plus de 200 éléments de backlog priorisés avec MoSCoW et RICE sur 43 sprints.",
  },
  autoParts: {
    es: "Retailer de autopartes de EE. UU.: implementación de Microsoft Dynamics ERP y catálogo electrónico con búsqueda por VIN y 99.5% de precisión de datos.",
    en: "US auto parts retailer: Microsoft Dynamics ERP rollout and a VIN-based electronic catalog with 99.5% data accuracy.",
    fr: "Distributeur américain de pièces auto : déploiement de Microsoft Dynamics ERP et catalogue électronique avec recherche par VIN et 99,5 % de précision des données.",
  },
  autoPartsErrors: {
    es: "Retailer de autopartes de EE. UU.: integraciones POS–ERP–catálogo con APIs REST y SQL que redujeron 20% los errores manuales.",
    en: "US auto parts retailer: POS–ERP–catalog integrations with REST APIs and SQL that cut manual errors by 20%.",
    fr: "Distributeur américain de pièces auto : intégrations caisse–ERP–catalogue avec API REST et SQL qui ont réduit de 20 % les erreurs manuelles.",
  },
  portfolio: {
    es: 'Portafolio e-commerce de 5 marcas: de 5 marcas con más de 10 M USD anuales, +20% de ingresos al año y +15% de conversión.',
    en: '5-brand e-commerce portfolio: with $10M+ a year, +20% YoY revenue and a 15% conversion lift.',
    fr: "Portefeuille e-commerce de 5 marques : plus de 10 M USD par an, +20 % de chiffre d’affaires annuel et +15 % de conversion.",
  },
  portfolioSeo: {
    es: 'Portafolio e-commerce de 5 marcas: +25% de tráfico orgánico y una replataforma sin pérdida duradera de posiciones.',
    en: '5-brand e-commerce portfolio: +25% organic traffic and a re-platforming with no lasting ranking loss.',
    fr: "Portefeuille e-commerce de 5 marques : +25 % de trafic organique et un changement de plateforme sans perte durable de positions.",
  },
  roas: {
    es: 'Portafolio e-commerce de 5 marcas: Quality Score +23%, conversiones +15% y ROAS promedio de 3.2x.',
    en: '5-brand e-commerce portfolio: Quality Score +23%, conversions +15% and a 3.2x average ROAS.',
    fr: "Portefeuille e-commerce de 5 marques : Quality Score +23 %, conversions +15 % et ROAS moyen de 3,2x.",
  },
  jewellery: {
    es: "E-commerce de joyería de plata: +40% de tráfico orgánico y top 5 en Google para 72 términos.",
    en: "Silver jewellery e-commerce: +40% organic traffic and top-5 Google rankings for 72 terms.",
    fr: "E-commerce de bijoux en argent : +40 % de trafic organique et top 5 sur Google pour 72 termes.",
  },
  jewelleryTech: {
    es: "E-commerce de joyería de plata: más de 150 errores de rastreo e indexación resueltos y 25% menos rastreo desperdiciado.",
    en: "Silver jewellery e-commerce: 150+ crawl and indexation issues fixed and 25% less crawl waste.",
    fr: "E-commerce de bijoux en argent : plus de 150 erreurs d’exploration et d’indexation corrigées et 25 % d’exploration inutile en moins.",
  },
  jewellerySchema: {
    es: "E-commerce de joyería de plata: schema de producto, negocio local y FAQ con ~15% más CTR.",
    en: "Silver jewellery e-commerce: Product, LocalBusiness and FAQ schema with a ~15% CTR lift.",
    fr: "E-commerce de bijoux en argent : schema Product, LocalBusiness et FAQ avec environ 15 % de CTR en plus.",
  },
  hotels: {
    es: 'Cadena hotelera internacional: contenido en español, francés y árabe con hreflang para más de 100 hoteles (+15% orgánico en temporada alta).',
    en: 'International hotel chain: Spanish, French and Arabic content with hreflang for 100+ hotels (+15% organic in peak season).',
    fr: "Chaîne hôtelière internationale : contenu en espagnol, en français et en arabe avec hreflang pour plus de 100 hôtels (+15 % de trafic organique en haute saison).",
  },
  lawFirm: {
    es: 'Despacho de abogados en EE. UU.: lanzamiento de una plataforma de negociación impulsada por IA, y un CRM para BDR.',
    en: 'US law firm: shipped an AI-powered negotiation platform, and a BDR CRM.',
    fr: "Cabinet d’avocats aux États-Unis : lancement d’une plateforme de négociation propulsée par l’IA, et d’un CRM BDR.",
  },
  lawFirmKpi: {
    es: 'Despacho de abogados en EE. UU.: tablero de KPIs que unifica marketing, leads y casos con SQL y APIs REST, reportando a la dirección.',
    en: 'US law firm: KPI dashboard unifying marketing, lead and case data via SQL and REST APIs, reporting to leadership.',
    fr: "Cabinet d’avocats aux États-Unis : tableau de bord qui réunit les données marketing, prospects et dossiers via SQL et API REST, présenté à la direction.",
  },
  lawFirmPortfolio: {
    es: 'Despacho de abogados en EE. UU.: SEO, CRO y contenido en un portafolio de 15 sitios.',
    en: 'US law firm: SEO, CRO and content across a 15-site portfolio.',
    fr: "Cabinet d’avocats aux États-Unis : SEO, CRO et contenu sur un portefeuille de 15 sites.",
  },
  freelance: {
    es: 'Más de 30 clientes como consultor SEO independiente: +20% de tráfico orgánico y +35% de formularios en promedio.',
    en: '30+ clients as an independent SEO consultant: +20% organic traffic and +35% lead forms on average.',
    fr: "Plus de 30 clients comme consultant SEO indépendant : +20 % de trafic organique et +35 % de formulaires en moyenne.",
  },
}
const pick = (locale: Locale, ...keys: (keyof typeof proof)[]) => keys.map((k) => proof[k][locale])

/** Shared answer to "how do you work?" used on every page. */
export const ENGAGEMENT: L<{ title: string; items: { name: string; text: string }[] }> = {
  es: {
    title: 'Formas de trabajar conmigo',
    items: [
      { name: 'Contrato de largo plazo', text: 'Me integro a tu equipo durante meses.' },
      { name: 'Contrato corto', text: 'Para un lanzamiento, migración o auditoría con fecha.' },
      { name: 'Por proyecto', text: 'Alcance cerrado y precio acordado desde el inicio.' },
      { name: 'Consultoría puntual', text: 'Sesiones para resolver una pregunta concreta.' },
    ],
  },
  en: {
    title: 'Ways to work with me',
    items: [
      { name: 'Long-term contract', text: 'I join your team for months at a time.' },
      { name: 'Short-term contract', text: 'For a launch, migration or audit with a deadline.' },
      { name: 'Per project', text: 'Fixed scope and a price agreed up front.' },
      { name: 'One-off consulting', text: 'Sessions to solve one specific question.' },
    ],
  },
  fr: {
    title: 'Façons de travailler avec moi',
    items: [
      { name: 'Mission longue', text: 'Je rejoins votre équipe pendant plusieurs mois.' },
      { name: 'Mission courte', text: 'Pour un lancement, une migration ou un audit avec une échéance.' },
      { name: 'Au projet', text: 'Périmètre fermé et prix convenu dès le départ.' },
      { name: 'Conseil ponctuel', text: 'Des sessions pour répondre à une question précise.' },
    ],
  },
}

// French copy is filled in at the end of this file from service-pages.fr.ts (English stands in until then).
const P = (es: PageCopy, en: PageCopy): L<PageCopy> => ({ es, en, fr: en })

export const SERVICE_PAGES: ServicePage[] = [
  /* ------------------------------------------------------------------ PRODUCT */
  {
    slug: { es: 'consultoria-de-producto', en: 'product-consulting', fr: 'conseil-produit' },
    cmsSlug: 'consultoria-de-producto',
    copy: P(
      {
        title: 'Consultoría de producto y Product Owner en México',
        metaTitle: 'Consultor de producto y Product Owner en México | Youssef El Karmi',
        metaDescription:
          'Product Owner senior con 12+ años en e-commerce, retail y ERP: 43 sprints y cero defectos críticos al lanzar dos tiendas. Por contrato, por sprint o por proyecto.',
        keywords: ['consultor de producto', 'product owner freelance', 'product owner México', 'product manager por contrato', 'consultoría de producto digital', 'business systems analyst'],
        answer:
          'Youssef El Karmi es Product Owner y consultor de producto en Ciudad de México con más de 12 años de experiencia. Ayuda a empresas a definir qué construir, priorizar el backlog y llevar productos de e-commerce, retail y sistemas empresariales a producción sin defectos críticos.',
        forWho: [
          'Empresas de retail y e-commerce que necesitan un Product Owner con experiencia sin contratar a tiempo completo.',
          'Equipos de tecnología con un backlog desordenado o sin criterios de aceptación claros.',
          'Proyectos de integración (ERP, CRM, POS) que requieren a alguien que traduzca negocio a requisitos técnicos.',
        ],
        deliverables: ['Backlog priorizado (MoSCoW, RICE) y roadmap', 'Historias de usuario con criterios de aceptación', 'BRD, SDD y especificaciones funcionales', 'Plan y ejecución de UAT', 'Coordinación de proveedores y squads'],
        process: [
          { name: 'Diagnóstico', text: 'Entiendo el negocio, los usuarios y el estado actual del producto y los sistemas.' },
          { name: 'Definición', text: 'Convierto objetivos en requisitos, historias y un roadmap priorizado.' },
          { name: 'Entrega', text: 'Acompaño los sprints, resuelvo bloqueos y valido cada entrega.' },
          { name: 'Lanzamiento', text: 'Coordino UAT, liberación y medición de resultados.' },
        ],
        proof: pick('es', 'sprints', 'food', 'beauty', 'autoParts'),
        faq: [
          { q: '¿Qué hace un Product Owner por contrato?', a: 'Asume la responsabilidad del backlog y de las decisiones de producto durante el periodo acordado: prioriza, escribe historias de usuario, acompaña al equipo en cada sprint y valida lo que se entrega.' },
          { q: '¿Trabajas en remoto?', a: 'Sí. Trabajo desde Ciudad de México en remoto o en esquema híbrido, en español, inglés o francés.' },
          { q: '¿Con qué metodologías trabajas?', a: 'Scrum, Kanban y SAFe, con Jira y Confluence. Priorizo con MoSCoW y RICE y alineo el trabajo con OKRs.' },
          { q: '¿Cuánto cuesta?', a: 'Depende del formato: contrato de largo plazo, contrato corto, por proyecto o consultoría puntual. Agenda una llamada y te doy una propuesta clara.' },
        ],
      },
      {
        title: 'Product consulting and Product Owner services',
        metaTitle: 'Product Consultant & Product Owner for Hire | Youssef El Karmi',
        metaDescription:
          'Senior Product Owner with 12+ years in e-commerce, retail and ERP. Discovery, backlog, BRDs, UAT and integrations. Long-term, short-term or per project.',
        keywords: ['product consultant', 'freelance product owner', 'contract product owner', 'product owner for hire', 'digital product consulting', 'business systems analyst'],
        answer:
          'Youssef El Karmi is a Product Owner and product consultant based in Mexico City with 12+ years of experience. He helps companies decide what to build, prioritize the backlog and ship e-commerce, retail and enterprise-system products with zero critical defects.',
        forWho: [
          'Retail and e-commerce companies that need an experienced Product Owner without a full-time hire.',
          'Tech teams with a messy backlog or no clear acceptance criteria.',
          'Integration projects (ERP, CRM, POS) that need someone to translate business needs into technical requirements.',
        ],
        deliverables: ['Prioritized backlog (MoSCoW, RICE) and roadmap', 'User stories with acceptance criteria', 'BRDs, SDDs and functional specs', 'UAT plan and execution', 'Vendor and squad coordination'],
        process: [
          { name: 'Diagnose', text: 'I learn the business, the users and the current state of the product and systems.' },
          { name: 'Define', text: 'I turn goals into requirements, stories and a prioritized roadmap.' },
          { name: 'Deliver', text: 'I work through the sprints, remove blockers and validate every increment.' },
          { name: 'Launch', text: 'I run UAT, release and results measurement.' },
        ],
        proof: pick('en', 'sprints', 'food', 'beauty', 'autoParts'),
        faq: [
          { q: 'What does a contract Product Owner do?', a: 'They own the backlog and product decisions for the agreed period: prioritize, write user stories, work with the team every sprint and validate what ships.' },
          { q: 'Do you work remotely?', a: 'Yes. I work from Mexico City, remote or hybrid, in English, Spanish or French.' },
          { q: 'Which methodologies do you use?', a: 'Scrum, Kanban and SAFe, with Jira and Confluence. I prioritize with MoSCoW and RICE and align work to OKRs.' },
          { q: 'How much does it cost?', a: 'It depends on the format: long-term contract, short-term contract, per project or one-off consulting. Book a call and I will send a clear proposal.' },
        ],
      },
    ),
    subs: [
      {
        slug: { es: 'product-owner-por-contrato', en: 'contract-product-owner', fr: 'product-owner-freelance' },
        copy: P(
          {
            title: 'Product Owner por contrato',
            metaTitle: 'Product Owner por contrato o freelance en México | Youssef El Karmi',
            metaDescription: 'Contrata un Product Owner senior por meses, por sprint o por proyecto. Backlog, historias de usuario, UAT y entrega sin defectos críticos.',
            keywords: ['product owner por contrato', 'product owner freelance', 'contratar product owner', 'product owner remoto', 'product owner temporal'],
            answer: 'Un Product Owner por contrato se integra a tu equipo durante el tiempo que lo necesites para dirigir el backlog y las entregas. Youssef El Karmi trabaja así con empresas de retail, e-commerce y servicios, en remoto desde Ciudad de México.',
            forWho: ['Equipos sin Product Owner o con la vacante abierta.', 'Proyectos con fecha de lanzamiento que no pueden esperar una contratación.', 'Empresas que quieren profesionalizar su forma de priorizar.'],
            deliverables: ['Backlog limpio y priorizado', 'Ceremonias de Scrum dirigidas', 'Historias y criterios de aceptación', 'Reportes de avance para dirección', 'Traspaso ordenado al cerrar el contrato'],
            process: [
              { name: 'Arranque', text: 'En la primera semana reviso backlog, roadmap y equipo.' },
              { name: 'Orden', text: 'Limpio y priorizo el backlog con MoSCoW o RICE.' },
              { name: 'Ritmo', text: 'Dirijo planning, refinamiento, revisión y retro.' },
              { name: 'Traspaso', text: 'Dejo documentación para que el equipo siga sin mí.' },
            ],
            proof: pick('es', 'sprints', 'food', 'beauty'),
            faq: [
              { q: '¿Cuánto tiempo mínimo dura un contrato?', a: 'Puede ser de unas semanas (contrato corto) a varios meses (largo plazo). Lo definimos según tu objetivo.' },
              { q: '¿Puedes trabajar con un equipo externo o una agencia?', a: 'Sí, he coordinado proveedores externos y squads de distintas empresas en el mismo proyecto.' },
              { q: '¿Qué herramientas usas?', a: 'Jira y Confluence principalmente; me adapto a las de tu equipo.' },
            ],
          },
          {
            title: 'Contract Product Owner',
            metaTitle: 'Contract & Freelance Product Owner | Youssef El Karmi',
            metaDescription: 'Hire a senior Product Owner for months, sprints or a single project. Backlog, user stories, UAT and launches with zero critical defects.',
            keywords: ['contract product owner', 'freelance product owner', 'hire a product owner', 'remote product owner', 'interim product owner'],
            answer: 'A contract Product Owner joins your team for as long as you need to run the backlog and deliveries. Youssef El Karmi works this way with retail, e-commerce and services companies, remotely from Mexico City.',
            forWho: ['Teams without a Product Owner or with the role still open.', 'Projects with a launch date that cannot wait for a hire.', 'Companies that want a more professional way to prioritize.'],
            deliverables: ['Clean, prioritized backlog', 'Scrum ceremonies run end to end', 'Stories and acceptance criteria', 'Progress reports for leadership', 'Orderly handover at the end'],
            process: [
              { name: 'Start', text: 'In week one I review the backlog, roadmap and team.' },
              { name: 'Order', text: 'I clean and prioritize the backlog with MoSCoW or RICE.' },
              { name: 'Rhythm', text: 'I run planning, refinement, review and retro.' },
              { name: 'Handover', text: 'I leave documentation so the team can continue without me.' },
            ],
            proof: pick('en', 'sprints', 'food', 'beauty'),
            faq: [
              { q: 'What is the minimum contract length?', a: 'From a few weeks (short-term) to several months (long-term). We set it around your goal.' },
              { q: 'Can you work with an external team or agency?', a: 'Yes, I have coordinated external vendors and squads from different companies on the same project.' },
              { q: 'Which tools do you use?', a: 'Mainly Jira and Confluence; I adapt to your team\'s tools.' },
            ],
          },
        ),
      },
      {
        slug: { es: 'discovery-y-requisitos', en: 'discovery-and-requirements', fr: 'discovery-et-exigences' },
        copy: P(
          {
            title: 'Discovery y requisitos (BRD, SDD, historias de usuario)',
            metaTitle: 'Redacción de BRD, SDD e historias de usuario | Youssef El Karmi',
            metaDescription: 'Discovery y documentación de requisitos por un Product Owner senior: BRD, SDD, especificaciones e historias de usuario que tu equipo puede construir sin dudas.',
            keywords: ['discovery de producto', 'documento BRD', 'documento SDD', 'requisitos funcionales', 'historias de usuario', 'especificación funcional'],
            answer: 'El discovery convierte una idea o un problema de negocio en requisitos claros antes de escribir código. Youssef El Karmi entrega BRD, SDD, especificaciones funcionales e historias de usuario que el equipo técnico puede estimar y construir.',
            forWho: ['Empresas que van a contratar desarrollo y necesitan un alcance claro.', 'Equipos que reciben pedidos vagos del negocio.', 'Proyectos de integración con muchos sistemas y áreas involucradas.'],
            deliverables: ['BRD (requisitos de negocio)', 'SDD y especificaciones funcionales', 'Mapa de flujos y datos entre sistemas', 'Historias de usuario con criterios de aceptación', 'Backlog inicial estimable'],
            process: [
              { name: 'Entrevistas', text: 'Hablo con negocio, usuarios y tecnología.' },
              { name: 'Mapa', text: 'Dibujo procesos, sistemas y flujos de datos actuales y futuros.' },
              { name: 'Documentos', text: 'Redacto BRD, SDD y especificaciones.' },
              { name: 'Validación', text: 'Reviso cada requisito con las áreas antes de entregarlo.' },
            ],
            proof: pick('es', 'autoParts', 'food'),
            faq: [
              { q: '¿Qué diferencia hay entre BRD y SDD?', a: 'El BRD describe qué necesita el negocio y por qué; el SDD describe cómo lo resolverá el sistema, con integraciones, datos y reglas.' },
              { q: '¿Cuánto dura un discovery?', a: 'Normalmente de dos a seis semanas, según el número de áreas y sistemas.' },
              { q: '¿Los documentos sirven para cotizar con proveedores?', a: 'Sí, están pensados para que un proveedor pueda estimar y construir sin ambigüedades.' },
            ],
          },
          {
            title: 'Discovery and requirements (BRDs, SDDs, user stories)',
            metaTitle: 'BRD, SDD & User Story Writing for Hire | Youssef El Karmi',
            metaDescription: 'Discovery and requirements writing by a senior Product Owner: BRDs, SDDs, functional specs and user stories your developers can build without guesswork.',
            keywords: ['product discovery', 'business requirements document', 'system design document', 'functional requirements', 'user stories', 'functional specification'],
            answer: 'Discovery turns an idea or a business problem into clear requirements before any code is written. Youssef El Karmi delivers BRDs, SDDs, functional specs and user stories that engineering can estimate and build.',
            forWho: ['Companies about to hire development and needing a clear scope.', 'Teams receiving vague requests from the business.', 'Integration projects with many systems and departments.'],
            deliverables: ['BRD (business requirements)', 'SDD and functional specs', 'System and data-flow map', 'User stories with acceptance criteria', 'Estimable starting backlog'],
            process: [
              { name: 'Interviews', text: 'I talk to business, users and engineering.' },
              { name: 'Map', text: 'I map current and future processes, systems and data flows.' },
              { name: 'Documents', text: 'I write the BRD, SDD and specs.' },
              { name: 'Validation', text: 'I review every requirement with stakeholders before handing it over.' },
            ],
            proof: pick('en', 'autoParts', 'food'),
            faq: [
              { q: 'What is the difference between a BRD and an SDD?', a: 'The BRD describes what the business needs and why; the SDD describes how the system will solve it, with integrations, data and rules.' },
              { q: 'How long does discovery take?', a: 'Usually two to six weeks, depending on the number of departments and systems.' },
              { q: 'Can vendors quote from these documents?', a: 'Yes, they are written so a vendor can estimate and build without ambiguity.' },
            ],
          },
        ),
      },
      {
        slug: { es: 'analisis-de-sistemas-erp', en: 'erp-systems-analysis', fr: 'analyse-systemes-erp' },
        copy: P(
          {
            title: 'Análisis de sistemas e integraciones ERP, CRM y POS',
            metaTitle: 'Business Systems Analyst: ERP, POS y CRM | Youssef El Karmi',
            metaDescription: 'Análisis de sistemas para implementaciones de Microsoft Dynamics ERP, NetSuite y Workday, e integraciones POS, catálogo y CRM con APIs y SQL.',
            keywords: ['business systems analyst', 'integración ERP', 'Microsoft Dynamics ERP', 'integración POS ERP', 'analista de sistemas ERP', 'NetSuite'],
            answer: 'Un Business Systems Analyst conecta lo que el negocio necesita con cómo se integran los sistemas. Youssef El Karmi ha documentado y validado integraciones entre POS, ERP, catálogo y CRM con APIs REST, JSON, XML y SQL.',
            forWho: ['Empresas implementando o migrando un ERP.', 'Retailers con datos que no cuadran entre tienda, e-commerce y ERP.', 'Equipos que necesitan diagnosticar fallas de integración.'],
            deliverables: ['Mapeo de flujos de datos entre sistemas', 'Especificaciones de integración (REST, JSON, XML)', 'Consultas SQL de validación y conciliación', 'Casos de prueba y UAT', 'Materiales de capacitación'],
            process: [
              { name: 'Inventario', text: 'Listo sistemas, datos y procesos que se tocan.' },
              { name: 'Diseño', text: 'Defino integraciones, reglas y responsables.' },
              { name: 'Validación', text: 'Verifico datos con SQL y pruebas de punta a punta.' },
              { name: 'Estabilización', text: 'Analizo causas raíz y cierro defectos.' },
            ],
            proof: pick('es', 'autoParts', 'autoPartsErrors', 'beauty'),
            faq: [
              { q: '¿Con qué ERPs has trabajado?', a: 'Microsoft Dynamics ERP, NetSuite y Workday.' },
              { q: '¿Escribes SQL?', a: 'Sí, uso SQL para validar datos, conciliar registros y encontrar la causa raíz de fallas de integración.' },
              { q: '¿Trabajas con BigQuery?', a: 'Sí, diseñé un data lake en BigQuery que unifica POS, pedidos online, CRM y app.' },
            ],
          },
          {
            title: 'Systems analysis and ERP, CRM and POS integrations',
            metaTitle: 'Business Systems Analyst: ERP, POS & CRM | Youssef El Karmi',
            metaDescription: 'Systems analysis for Microsoft Dynamics ERP, NetSuite and Workday rollouts, plus POS, catalog and CRM integrations with APIs and SQL.',
            keywords: ['business systems analyst', 'ERP integration', 'Microsoft Dynamics ERP', 'POS ERP integration', 'ERP systems analyst', 'NetSuite'],
            answer: 'A Business Systems Analyst connects what the business needs with how systems integrate. Youssef El Karmi has documented and validated integrations between POS, ERP, catalog and CRM using REST APIs, JSON, XML and SQL.',
            forWho: ['Companies implementing or migrating an ERP.', 'Retailers whose data does not match across stores, e-commerce and ERP.', 'Teams that need to diagnose integration failures.'],
            deliverables: ['Cross-system data-flow mapping', 'Integration specs (REST, JSON, XML)', 'SQL validation and reconciliation queries', 'Test cases and UAT', 'Training materials'],
            process: [
              { name: 'Inventory', text: 'I list the systems, data and processes involved.' },
              { name: 'Design', text: 'I define integrations, rules and owners.' },
              { name: 'Validation', text: 'I verify data with SQL and end-to-end tests.' },
              { name: 'Stabilize', text: 'I run root-cause analysis and close defects.' },
            ],
            proof: pick('en', 'autoParts', 'autoPartsErrors', 'beauty'),
            faq: [
              { q: 'Which ERPs have you worked with?', a: 'Microsoft Dynamics ERP, NetSuite and Workday.' },
              { q: 'Do you write SQL?', a: 'Yes, I use SQL to validate data, reconcile records and find the root cause of integration failures.' },
              { q: 'Do you work with BigQuery?', a: 'Yes, I designed a BigQuery data lake unifying POS, online orders, CRM and app data.' },
            ],
          },
        ),
      },
    ],
  },

  /* ---------------------------------------------------------------------- SEO */
  {
    slug: { es: 'seo-y-geo', en: 'seo-and-geo', fr: 'seo-et-geo' },
    cmsSlug: 'seo-y-geo',
    copy: P(
      {
        title: 'Consultor SEO en México',
        metaTitle: 'Consultor SEO en México y CDMX: SEO y GEO | Youssef El Karmi',
        metaDescription: 'Consultor SEO en Ciudad de México (CDMX) con 12+ años: SEO técnico, contenido y GEO para posicionar tu empresa en Google, AI Overviews y ChatGPT.',
        keywords: ['consultor SEO CDMX', 'consultor SEO en la CDMX', 'consultoría SEO', 'SEO México', 'SEO en México', 'consultor SEO México', 'consultor SEO', 'posicionamiento web México', 'posicionamiento SEO México', 'agencia SEO México', 'SEO Ciudad de México', 'GEO', 'auditoría SEO'],
        answer: 'Youssef El Karmi es consultor SEO en México, con base en Ciudad de México y más de 12 años de experiencia. Posiciona sitios de empresas mexicanas e internacionales en Google y en motores de respuesta con IA como Google AI Overviews, ChatGPT y Perplexity, con resultados como +40% de tráfico orgánico y top 5 para 72 palabras clave.',
        cta: '¿Hablamos del SEO de tu empresa?',
        forWho: ['Tiendas en línea que dependen del tráfico orgánico.', 'Marcas que no aparecen cuando la gente pregunta a ChatGPT o a Google.', 'Equipos con problemas de rastreo, indexación o velocidad.'],
        deliverables: ['Auditoría técnica priorizada', 'Investigación de palabras clave e intención', 'Estrategia de contenido y enlazado interno', 'Schema JSON-LD y optimización para IA (GEO)', 'Reportes en GA4, Search Console y Looker Studio'],
        process: [
          { name: 'Auditoría', text: 'Reviso rastreo, indexación, velocidad, contenido y enlaces.' },
          { name: 'Estrategia', text: 'Defino palabras clave, intención y prioridades por impacto.' },
          { name: 'Ejecución', text: 'Llevo los cambios al backlog del equipo para que se publiquen.' },
          { name: 'Medición', text: 'Sigo posiciones, tráfico, citas en IA y conversiones.' },
        ],
        proof: pick('es', 'jewellery', 'portfolioSeo', 'freelance', 'hotels'),
        faq: [
          { q: '¿Qué es GEO?', a: 'GEO (Generative Engine Optimization) es optimizar tu contenido y tu marca para que los motores con IA, como ChatGPT, Perplexity o Google AI Overviews, te citen en sus respuestas.' },
          { q: '¿En cuánto tiempo se ven resultados de SEO?', a: 'Los arreglos técnicos pueden notarse en semanas; el crecimiento orgánico sólido suele tomar de tres a seis meses.' },
          { q: '¿Qué herramientas usas?', a: 'Google Search Console, GA4, Semrush, Ahrefs, Screaming Frog, Moz y Looker Studio.' },
          { q: '¿Haces SEO en varios idiomas?', a: 'Sí, en español, inglés, francés y árabe, con hreflang para SEO internacional.' },
          { q: '¿Trabajas con empresas fuera de la Ciudad de México?', a: 'Sí. Vivo en Ciudad de México y trabajo en remoto con empresas de todo el país, como Guadalajara, Monterrey o Querétaro, y también de Estados Unidos y Latinoamérica.' },
          { q: '¿Es mejor contratar un consultor SEO o una agencia SEO en México?', a: 'Depende de tu equipo. Un consultor te da trato directo con quien hace el trabajo y se integra a tu backlog; una agencia aporta más manos para producir contenido o enlaces a gran escala. Muchas empresas combinan ambos.' },
          { q: '¿Cuánto cuesta el SEO en México?', a: 'Depende del tamaño del sitio, la competencia de tu sector y si necesitas solo estrategia o también ejecución. Trabajo por contrato, por proyecto o por sesión, con el alcance y el precio acordados antes de empezar.' },
          { q: '¿Garantizas el primer lugar en Google?', a: 'No. Nadie controla el algoritmo de Google y quien garantiza posiciones no está siendo honesto. Lo que sí comprometo es un plan priorizado, cambios publicados y métricas claras de avance.' },
        ],
        guide: [
          {
            h: 'SEO en México: qué funciona hoy',
            p: [
              'Hacer SEO en México no es traducir una estrategia de Estados Unidos o de España. La gente busca con vocabulario mexicano, compara precios con marketplaces como Mercado Libre y Amazon México, y cada vez más recibe la respuesta directamente de Google AI Overviews o de ChatGPT, sin hacer clic.',
              'Por eso trabajo el SEO en tres capas: una base técnica sólida para que Google rastree e indexe todo lo importante, contenido que responde a las preguntas reales de tus clientes en español de México, y señales de entidad (datos estructurados, perfiles y menciones) para que los motores con IA entiendan quién eres y te citen.',
            ],
          },
          {
            h: 'Posicionamiento web para empresas mexicanas',
            p: [
              'Con más de 30 clientes como consultor SEO independiente, el patrón se repite: la mayoría de los sitios no pierde posiciones por falta de contenido, sino por problemas técnicos que nadie priorizó, como páginas que no se indexan, URLs duplicadas, sitios lentos en celular o migraciones sin redirecciones.',
              'Mi trabajo empieza ahí y sigue con una estrategia de palabras clave por intención: qué busca alguien que está listo para comprar o contratar, qué busca quien apenas está investigando y qué páginas de tu sitio deben responder a cada uno.',
            ],
          },
          {
            h: 'SEO local en Ciudad de México, Guadalajara, Monterrey y el resto del país',
            p: [
              'Si tu negocio atiende una ciudad o una zona, el SEO local pesa tanto como el sitio: un perfil de Google Business completo y consistente, páginas de servicio por ubicación cuando tiene sentido, y datos estructurados de negocio local. En el sitio de una joyería de plata en Guadalajara, el schema de producto, negocio local y FAQ coincidió con cerca de 15% más CTR.',
              'Trabajo desde Ciudad de México en remoto con empresas de todo el país y también con marcas de Estados Unidos que venden en México o al público hispano.',
            ],
          },
          {
            h: 'SEO para e-commerce y marcas con varios mercados',
            p: [
              'En tiendas en línea, el SEO se gana en las categorías y las fichas de producto: filtros que no generen miles de URLs duplicadas, textos de categoría útiles, schema de producto con precio y disponibilidad reales, y migraciones de plataforma sin perder tráfico. En un portafolio de cinco marcas logré +25% de tráfico orgánico y una replataforma sin pérdida duradera de posiciones.',
              'Si vendes en varios países o idiomas, el hreflang y la estructura de URLs deciden qué versión ve cada mercado. En una cadena hotelera internacional trabajé contenido en español, francés y árabe para más de 100 hoteles.',
            ],
          },
          {
            h: 'Consultor SEO o agencia SEO en México',
            p: [
              'Una agencia te da volumen; un consultor te da criterio y continuidad. Como consultor me integro a tu equipo de producto o de marketing, llevo los cambios al backlog de desarrollo y doy seguimiento hasta que se publican. Esa experiencia como Product Owner es la diferencia: las recomendaciones SEO no se quedan en un PDF.',
            ],
          },
        ],
      },
      {
        title: 'SEO consultant in Mexico',
        metaTitle: 'SEO Consultant in Mexico: SEO & GEO | Youssef El Karmi',
        cta: "Let's talk about your SEO",
        metaDescription: 'SEO consultant with 12+ years: technical SEO, content and GEO to rank on Google, AI Overviews, ChatGPT and Perplexity. Proven +40% organic traffic.',
        keywords: ['SEO Mexico', 'SEO consultant Mexico', 'SEO consultant', 'Mexico City SEO', 'GEO consultant', 'generative engine optimization', 'AI search optimization', 'ChatGPT SEO', 'SEO audit', 'technical SEO consultant'],
        answer: 'Youssef El Karmi is an SEO and GEO consultant based in Mexico City with 12+ years of experience. He optimizes sites for Google and for AI answer engines such as Google AI Overviews, ChatGPT and Perplexity, with results like +40% organic traffic and top-5 rankings for 72 keywords.',
        forWho: ['Online stores that depend on organic traffic.', 'Brands that do not show up when people ask ChatGPT or Google.', 'Teams with crawling, indexation or speed problems.'],
        deliverables: ['Prioritized technical audit', 'Keyword and intent research', 'Content and internal linking strategy', 'JSON-LD schema and AI optimization (GEO)', 'Reporting in GA4, Search Console and Looker Studio'],
        process: [
          { name: 'Audit', text: 'I review crawling, indexation, speed, content and links.' },
          { name: 'Strategy', text: 'I set keywords, intent and priorities by impact.' },
          { name: 'Execution', text: 'I put changes into the team backlog so they actually ship.' },
          { name: 'Measurement', text: 'I track rankings, traffic, AI citations and conversions.' },
        ],
        proof: pick('en', 'jewellery', 'portfolioSeo', 'freelance', 'hotels'),
        faq: [
          { q: 'What is GEO?', a: 'GEO (Generative Engine Optimization) means optimizing your content and brand so AI engines such as ChatGPT, Perplexity or Google AI Overviews cite you in their answers.' },
          { q: 'How long does SEO take to work?', a: 'Technical fixes can show in weeks; solid organic growth usually takes three to six months.' },
          { q: 'Which tools do you use?', a: 'Google Search Console, GA4, Semrush, Ahrefs, Screaming Frog, Moz and Looker Studio.' },
          { q: 'Do you do multilingual SEO?', a: 'Yes, in Spanish, English, French and Arabic, with hreflang for international SEO.' },
          { q: 'Do you work with companies outside Mexico City?', a: 'Yes. I am based in Mexico City and work remotely with companies across Mexico, the United States and Latin America.' },
          { q: 'Do you guarantee the first position on Google?', a: 'No. Nobody controls Google’s algorithm, and anyone who guarantees rankings is not being honest. What I commit to is a prioritized plan, shipped changes and clear progress metrics.' },
        ],
        guide: [
          {
            h: 'SEO in Mexico: what works today',
            p: [
              'SEO in Mexico is not a translated US or Spain strategy. People search with Mexican vocabulary, compare prices with marketplaces such as Mercado Libre and Amazon Mexico, and increasingly get their answer straight from Google AI Overviews or ChatGPT.',
              'I work in three layers: a solid technical base so Google crawls and indexes everything important, content that answers your customers’ real questions in Mexican Spanish, and entity signals (structured data, profiles and mentions) so AI engines understand who you are and cite you.',
            ],
          },
          {
            h: 'For US brands selling in Mexico or to Spanish speakers',
            p: [
              'If you sell in both markets, hreflang and URL structure decide which version each audience sees. I have run Spanish, French and Arabic content with hreflang for 100+ hotels of an international chain, and SEO for a five-brand e-commerce portfolio with +25% organic traffic.',
            ],
          },
        ],
      },
    ),
    subs: [
      {
        slug: { es: 'auditoria-seo-tecnica', en: 'technical-seo-audit', fr: 'audit-seo-technique' },
        copy: P(
          {
            title: 'Auditoría SEO técnica',
            metaTitle: 'Auditoría SEO técnica: rastreo, indexación y Core Web Vitals | Youssef El Karmi',
            metaDescription: 'Auditoría SEO técnica con plan priorizado: rastreo, indexación, Core Web Vitals, schema, canonicals, hreflang y migraciones sin perder tráfico.',
            keywords: ['auditoría SEO técnica', 'auditoría SEO', 'Core Web Vitals', 'errores de indexación', 'migración SEO', 'crawl budget'],
            answer: 'Una auditoría SEO técnica encuentra lo que impide que Google rastree, indexe y posicione tu sitio, y lo ordena por impacto. Youssef El Karmi entrega un plan priorizado listo para el equipo de desarrollo.',
            forWho: ['Sitios que perdieron tráfico sin razón clara.', 'Tiendas con miles de URLs, filtros o productos duplicados.', 'Empresas que van a migrar o cambiar de plataforma.'],
            deliverables: ['Informe de rastreo e indexación', 'Revisión de Core Web Vitals y velocidad', 'Canonicals, hreflang, sitemaps y robots.txt', 'Mapa de redirecciones 301 para migraciones', 'Lista de tareas priorizada para desarrollo'],
            process: [
              { name: 'Rastreo', text: 'Rastreo el sitio con Screaming Frog y reviso Search Console.' },
              { name: 'Análisis', text: 'Cruzo datos de rastreo, logs, velocidad y tráfico.' },
              { name: 'Plan', text: 'Priorizo cada hallazgo por impacto y esfuerzo.' },
              { name: 'Seguimiento', text: 'Valido que cada arreglo quede publicado.' },
            ],
            proof: pick('es', 'jewelleryTech', 'portfolioSeo', 'food'),
            faq: [
              { q: '¿Cuánto tarda una auditoría técnica?', a: 'Entre una y tres semanas según el tamaño del sitio.' },
              { q: '¿Incluye la implementación?', a: 'La auditoría entrega el plan; puedo acompañar la implementación por proyecto o por contrato.' },
              { q: '¿Sirve antes de una migración?', a: 'Sí, es el mejor momento: el mapa de redirecciones evita perder posiciones.' },
            ],
          },
          {
            title: 'Technical SEO audit',
            metaTitle: 'Technical SEO Audit: Crawling, Indexing & Core Web Vitals | Youssef El Karmi',
            metaDescription: 'Technical SEO audit with a prioritized plan: crawling, indexation, Core Web Vitals, schema, canonicals, hreflang and migrations without traffic loss.',
            keywords: ['technical SEO audit', 'SEO audit', 'Core Web Vitals', 'indexation issues', 'SEO migration', 'crawl budget'],
            answer: 'A technical SEO audit finds what stops Google from crawling, indexing and ranking your site, then orders it by impact. Youssef El Karmi delivers a prioritized plan ready for your engineering team.',
            forWho: ['Sites that lost traffic for no clear reason.', 'Stores with thousands of URLs, filters or duplicate products.', 'Companies about to migrate or re-platform.'],
            deliverables: ['Crawling and indexation report', 'Core Web Vitals and speed review', 'Canonicals, hreflang, sitemaps and robots.txt', '301 redirect map for migrations', 'Prioritized task list for developers'],
            process: [
              { name: 'Crawl', text: 'I crawl the site with Screaming Frog and review Search Console.' },
              { name: 'Analyze', text: 'I cross crawl, log, speed and traffic data.' },
              { name: 'Plan', text: 'I rank every finding by impact and effort.' },
              { name: 'Follow up', text: 'I check that every fix goes live.' },
            ],
            proof: pick('en', 'jewelleryTech', 'portfolioSeo', 'food'),
            faq: [
              { q: 'How long does a technical audit take?', a: 'One to three weeks depending on site size.' },
              { q: 'Does it include implementation?', a: 'The audit delivers the plan; I can support implementation per project or on contract.' },
              { q: 'Is it useful before a migration?', a: 'Yes, it is the best moment: the redirect map prevents ranking loss.' },
            ],
          },
        ),
      },
      {
        slug: { es: 'geo-optimizacion-para-ia', en: 'geo-ai-search-optimization', fr: 'geo-optimisation-ia' },
        copy: P(
          {
            title: 'GEO: optimización para ChatGPT, Perplexity y Google AI Overviews',
            metaTitle: 'GEO: aparece en ChatGPT, Perplexity y AI Overviews | Youssef El Karmi',
            metaDescription: 'Generative Engine Optimization (GEO) y AEO: SEO de entidades, schema, llms.txt y contenido citable para que la IA mencione tu marca.',
            keywords: ['GEO', 'generative engine optimization', 'AEO', 'aparecer en ChatGPT', 'SEO para IA', 'Google AI Overviews', 'llms.txt'],
            answer: 'GEO es optimizar tu marca y contenido para que los motores de IA te citen. Youssef El Karmi trabaja SEO de entidades, datos estructurados, llms.txt y contenido con respuestas directas para que ChatGPT, Perplexity y Google AI Overviews mencionen tu negocio.',
            forWho: ['Marcas que la IA confunde con otras o no conoce.', 'Negocios cuyo tráfico de Google baja por las respuestas con IA.', 'Expertos y consultores que quieren ser la fuente citada.'],
            deliverables: ['Diagnóstico de cómo te describe la IA hoy', 'SEO de entidades y perfiles sameAs', 'Schema JSON-LD (Person, Organization, Service, FAQ)', 'llms.txt y contenido en Markdown', 'Reescritura de páginas con respuesta directa'],
            process: [
              { name: 'Diagnóstico', text: 'Pregunto a ChatGPT, Perplexity y Google qué saben de tu marca.' },
              { name: 'Entidad', text: 'Unifico nombre, perfiles y datos en todas las fuentes.' },
              { name: 'Contenido', text: 'Reescribo páginas clave con respuestas claras y citables.' },
              { name: 'Medición', text: 'Sigo menciones y citas en motores de IA.' },
            ],
            proof: pick('es', 'jewellery', 'jewellerySchema'),
            faq: [
              { q: '¿GEO reemplaza al SEO?', a: 'No. GEO se apoya en un SEO sólido; añade trabajo de entidad, estructura y contenido citable.' },
              { q: '¿Qué es llms.txt?', a: 'Un archivo que resume tu sitio para modelos de lenguaje, con enlaces a tus páginas clave.' },
              { q: '¿Se puede garantizar aparecer en ChatGPT?', a: 'Nadie puede garantizarlo, pero sí aumentar mucho la probabilidad con señales claras y consistentes.' },
            ],
          },
          {
            title: 'GEO: optimization for ChatGPT, Perplexity and Google AI Overviews',
            metaTitle: 'GEO: Get Cited by ChatGPT, Perplexity & AI Overviews | Youssef El Karmi',
            metaDescription: 'Generative Engine Optimization (GEO) and AEO: entity SEO, schema, llms.txt and citable content so AI engines mention your brand.',
            keywords: ['GEO', 'generative engine optimization', 'AEO', 'rank in ChatGPT', 'AI SEO', 'Google AI Overviews', 'llms.txt'],
            answer: 'GEO means optimizing your brand and content so AI engines cite you. Youssef El Karmi works on entity SEO, structured data, llms.txt and answer-first content so ChatGPT, Perplexity and Google AI Overviews mention your business.',
            forWho: ['Brands that AI confuses with others or does not know.', 'Businesses losing Google clicks to AI answers.', 'Experts and consultants who want to be the cited source.'],
            deliverables: ['Diagnosis of how AI describes you today', 'Entity SEO and sameAs profiles', 'JSON-LD schema (Person, Organization, Service, FAQ)', 'llms.txt and Markdown content', 'Answer-first page rewrites'],
            process: [
              { name: 'Diagnose', text: 'I ask ChatGPT, Perplexity and Google what they know about your brand.' },
              { name: 'Entity', text: 'I unify name, profiles and facts across every source.' },
              { name: 'Content', text: 'I rewrite key pages with clear, citable answers.' },
              { name: 'Measure', text: 'I track mentions and citations in AI engines.' },
            ],
            proof: pick('en', 'jewellery', 'jewellerySchema'),
            faq: [
              { q: 'Does GEO replace SEO?', a: 'No. GEO builds on solid SEO and adds entity, structure and citable-content work.' },
              { q: 'What is llms.txt?', a: 'A file that summarizes your site for language models, with links to your key pages.' },
              { q: 'Can you guarantee showing up in ChatGPT?', a: 'Nobody can guarantee it, but clear, consistent signals greatly increase the odds.' },
            ],
          },
        ),
      },
      {
        slug: { es: 'seo-para-ecommerce', en: 'ecommerce-seo', fr: 'seo-e-commerce' },
        copy: P(
          {
            title: 'SEO para e-commerce',
            metaTitle: 'SEO para e-commerce y tiendas Shopify | Youssef El Karmi',
            metaDescription: 'SEO para tiendas en línea: categorías, fichas de producto, filtros, schema de producto y migraciones. Shopify, WooCommerce, Magento y Salesforce Commerce Cloud.',
            keywords: ['SEO para e-commerce', 'SEO para tiendas en línea', 'SEO Shopify', 'SEO WooCommerce', 'SEO de fichas de producto', 'schema de producto'],
            answer: 'El SEO para e-commerce hace que tus categorías y productos aparezcan cuando la gente busca comprar. Youssef El Karmi lo ha aplicado en portafolios de varias marcas con +25% de tráfico orgánico y +20% de ingresos al año.',
            forWho: ['Tiendas en Shopify, WooCommerce, Magento o Salesforce Commerce Cloud.', 'Catálogos grandes con filtros y variantes.', 'Marcas que dependen demasiado de la publicidad pagada.'],
            deliverables: ['Arquitectura de categorías y URLs', 'Plantillas optimizadas de producto y categoría', 'Control de filtros y contenido duplicado', 'Schema de producto, reseñas y FAQ', 'Alineación de SEO y SEM'],
            process: [
              { name: 'Catálogo', text: 'Reviso categorías, productos, filtros y plantillas.' },
              { name: 'Palabras clave', text: 'Mapeo intención de compra a cada página.' },
              { name: 'Plantillas', text: 'Optimizo títulos, contenido y schema a escala.' },
              { name: 'Ingresos', text: 'Mido tráfico orgánico, conversión e ingresos.' },
            ],
            proof: pick('es', 'portfolio', 'portfolioSeo', 'jewellery', 'roas'),
            faq: [
              { q: '¿Qué plataformas conoces?', a: 'Shopify, WooCommerce, Adobe Commerce (Magento), BigCommerce y Salesforce Commerce Cloud.' },
              { q: '¿Cómo se manejan los filtros?', a: 'Decidiendo qué combinaciones merecen indexarse y bloqueando o canonizando el resto.' },
              { q: '¿SEO y publicidad pagada compiten?', a: 'Bien alineados se ayudan: en un portafolio de 5 marcas, alinear palabras clave subió 23% el Quality Score.' },
            ],
          },
          {
            title: 'E-commerce SEO',
            metaTitle: 'E-commerce SEO for Shopify & Online Stores | Youssef El Karmi',
            metaDescription: 'SEO for online stores: categories, product pages, filters, product schema and migrations. Shopify, WooCommerce, Magento and Salesforce Commerce Cloud.',
            keywords: ['ecommerce SEO', 'online store SEO', 'Shopify SEO', 'WooCommerce SEO', 'product page SEO', 'product schema'],
            answer: 'E-commerce SEO makes your categories and products show up when people search to buy. Youssef El Karmi has applied it across multi-brand portfolios with +25% organic traffic and +20% YoY revenue.',
            forWho: ['Stores on Shopify, WooCommerce, Magento or Salesforce Commerce Cloud.', 'Large catalogs with filters and variants.', 'Brands that rely too much on paid ads.'],
            deliverables: ['Category and URL architecture', 'Optimized product and category templates', 'Filter and duplicate-content control', 'Product, review and FAQ schema', 'SEO and SEM alignment'],
            process: [
              { name: 'Catalog', text: 'I review categories, products, filters and templates.' },
              { name: 'Keywords', text: 'I map purchase intent to every page.' },
              { name: 'Templates', text: 'I optimize titles, content and schema at scale.' },
              { name: 'Revenue', text: 'I measure organic traffic, conversion and revenue.' },
            ],
            proof: pick('en', 'portfolio', 'portfolioSeo', 'jewellery', 'roas'),
            faq: [
              { q: 'Which platforms do you know?', a: 'Shopify, WooCommerce, Adobe Commerce (Magento), BigCommerce and Salesforce Commerce Cloud.' },
              { q: 'How do you handle filters?', a: 'By deciding which combinations deserve indexing and blocking or canonicalizing the rest.' },
              { q: 'Do SEO and paid ads compete?', a: 'Aligned well, they help each other: on a 5-brand portfolio, keyword alignment lifted Quality Score by 23%.' },
            ],
          },
        ),
      },
    ],
  },

  /* ---------------------------------------------------------------- ECOMMERCE */
  {
    slug: { es: 'ecommerce-y-crm', en: 'ecommerce-and-crm', fr: 'e-commerce-et-crm' },
    cmsSlug: 'ecommerce-y-crm',
    copy: P(
      {
        title: 'Consultoría de e-commerce, CRM y lealtad',
        metaTitle: 'Consultor de e-commerce, CRM y lealtad en México | Youssef El Karmi',
        metaDescription: 'Consultor de e-commerce con 12+ años: operación de tiendas, CRM, programas de lealtad y conversión. +20% de ingresos al año en un portafolio de 5 marcas.',
        keywords: ['consultor e-commerce', 'consultor e-commerce México', 'consultoría CRM', 'programa de lealtad', 'gerente de e-commerce freelance', 'Salesforce Commerce Cloud'],
        answer: 'Youssef El Karmi es consultor de e-commerce, CRM y lealtad en Ciudad de México. Ha dirigido un portafolio de 5 marcas con más de 10 M USD anuales (+20% al año) y el programa de lealtad de un retailer global de belleza en México.',
        forWho: ['Marcas que venden en línea y quieren crecer con rentabilidad.', 'Retailers que quieren conocer y retener mejor a sus clientes.', 'Equipos que operan varias tiendas o marcas a la vez.'],
        deliverables: ['Diagnóstico del embudo y la operación', 'Roadmap de e-commerce y CRM', 'Diseño o mejora del programa de lealtad', 'Integraciones con Braze, Salesforce y BigQuery', 'Tableros de ventas, retención y conversión'],
        process: [
          { name: 'Diagnóstico', text: 'Analizo tráfico, conversión, pedidos y recompra.' },
          { name: 'Plan', text: 'Defino el roadmap por impacto en ingresos.' },
          { name: 'Ejecución', text: 'Coordino equipos internos y proveedores.' },
          { name: 'Optimización', text: 'Mido, pruebo y ajusto cada mes.' },
        ],
        proof: pick('es', 'portfolio', 'beauty', 'food'),
        faq: [
          { q: '¿Con qué plataformas trabajas?', a: 'Salesforce Commerce Cloud, Shopify, Adobe Commerce (Magento), WooCommerce y BigCommerce; en CRM, Braze y Salesforce Marketing Cloud.' },
          { q: '¿Puedes llevar la operación del e-commerce?', a: 'Sí, por contrato de largo plazo como gerente o Product Owner de e-commerce.' },
          { q: '¿Trabajas con marcas fuera de México?', a: 'Sí, he trabajado en remoto con equipos de Estados Unidos y Latinoamérica.' },
        ],
      },
      {
        title: 'E-commerce, CRM and loyalty consulting',
        metaTitle: 'E-commerce, CRM & Loyalty Consultant | Youssef El Karmi',
        metaDescription: 'E-commerce consultant with 12+ years: store operations, CRM, loyalty programmes and conversion. +20% YoY revenue across a 5-brand portfolio.',
        keywords: ['ecommerce consultant', 'ecommerce consulting', 'CRM consultant', 'loyalty program consultant', 'freelance ecommerce manager', 'Salesforce Commerce Cloud'],
        answer: 'Youssef El Karmi is an e-commerce, CRM and loyalty consultant based in Mexico City. He has run a 5-brand portfolio with $10M+ a year (+20% YoY) and the loyalty programme of a global beauty retailer in Mexico.',
        forWho: ['Brands that sell online and want profitable growth.', 'Retailers that want to know and retain customers better.', 'Teams running several stores or brands at once.'],
        deliverables: ['Funnel and operations diagnosis', 'E-commerce and CRM roadmap', 'Loyalty programme design or improvement', 'Braze, Salesforce and BigQuery integrations', 'Sales, retention and conversion dashboards'],
        process: [
          { name: 'Diagnose', text: 'I analyze traffic, conversion, orders and repeat purchase.' },
          { name: 'Plan', text: 'I build the roadmap by revenue impact.' },
          { name: 'Execute', text: 'I coordinate internal teams and vendors.' },
          { name: 'Optimize', text: 'I measure, test and adjust every month.' },
        ],
        proof: pick('en', 'portfolio', 'beauty', 'food'),
        faq: [
          { q: 'Which platforms do you work with?', a: 'Salesforce Commerce Cloud, Shopify, Adobe Commerce (Magento), WooCommerce and BigCommerce; for CRM, Braze and Salesforce Marketing Cloud.' },
          { q: 'Can you run e-commerce operations?', a: 'Yes, on a long-term contract as e-commerce manager or Product Owner.' },
          { q: 'Do you work with brands outside Mexico?', a: 'Yes, I have worked remotely with teams in the US and Latin America.' },
        ],
      },
    ),
    subs: [
      {
        slug: { es: 'gestion-de-ecommerce', en: 'ecommerce-management', fr: 'gestion-e-commerce' },
        copy: P(
          {
            title: 'Gestión de e-commerce (Shopify, Salesforce Commerce Cloud, Magento)',
            metaTitle: 'Gestión de e-commerce y tiendas en línea | Youssef El Karmi',
            metaDescription: 'Gestión de e-commerce por contrato: roadmap, operación de pedidos, proveedores y crecimiento en Shopify, Salesforce Commerce Cloud y Magento.',
            keywords: ['gestión de e-commerce', 'gerente de e-commerce', 'e-commerce manager freelance', 'Shopify', 'Salesforce Commerce Cloud', 'Adobe Commerce'],
            answer: 'La gestión de e-commerce cubre producto, operación de pedidos y crecimiento de la tienda. Youssef El Karmi lo hizo durante cinco años para un portafolio de 5 marcas, con +20% de ingresos al año y +15% de conversión.',
            forWho: ['Marcas sin un responsable de e-commerce con experiencia.', 'Empresas con varias tiendas o marcas.', 'Negocios que van a replataformar.'],
            deliverables: ['Roadmap de la tienda', 'Flujos de pedidos, estatus y notificaciones', 'Coordinación con logística y proveedores', 'Calendario comercial y landing pages', 'Reporte mensual de ingresos'],
            process: [
              { name: 'Revisión', text: 'Reviso tienda, catálogo, operación y números.' },
              { name: 'Prioridades', text: 'Defino qué mover primero según ingresos.' },
              { name: 'Operación', text: 'Coordino equipos de fulfillment, merchandising y TI.' },
              { name: 'Crecimiento', text: 'Lanzo mejoras y campañas con medición.' },
            ],
            proof: pick('es', 'portfolio', 'roas'),
            faq: [
              { q: '¿Puedes ayudar en una replataforma?', a: 'Sí, protegiendo el SEO con mapas de redirección y auditorías de migración.' },
              { q: '¿Gestionas también la publicidad?', a: 'Coordino SEO y SEM juntos; en un portafolio de 5 marcas el ROAS promedio fue 3.2x.' },
              { q: '¿Formato de trabajo?', a: 'Contrato de largo plazo, contrato corto o por proyecto.' },
            ],
          },
          {
            title: 'E-commerce management (Shopify, Salesforce Commerce Cloud, Magento)',
            metaTitle: 'E-commerce Management for Online Stores | Youssef El Karmi',
            metaDescription: 'Contract e-commerce management: roadmap, order operations, vendors and growth on Shopify, Salesforce Commerce Cloud and Magento.',
            keywords: ['ecommerce management', 'ecommerce manager', 'freelance ecommerce manager', 'Shopify', 'Salesforce Commerce Cloud', 'Adobe Commerce'],
            answer: 'E-commerce management covers the store\'s product, order operations and growth. Youssef El Karmi did this for five years for a 5-brand portfolio, with +20% YoY revenue and a 15% conversion lift.',
            forWho: ['Brands without an experienced e-commerce lead.', 'Companies with several stores or brands.', 'Businesses about to re-platform.'],
            deliverables: ['Store roadmap', 'Order, status and notification flows', 'Logistics and vendor coordination', 'Trading calendar and landing pages', 'Monthly revenue report'],
            process: [
              { name: 'Review', text: 'I review the store, catalog, operations and numbers.' },
              { name: 'Priorities', text: 'I decide what to move first by revenue.' },
              { name: 'Operations', text: 'I coordinate fulfillment, merchandising and IT.' },
              { name: 'Growth', text: 'I ship improvements and campaigns with measurement.' },
            ],
            proof: pick('en', 'portfolio', 'roas'),
            faq: [
              { q: 'Can you help with a re-platforming?', a: 'Yes, protecting SEO with redirect maps and migration audits.' },
              { q: 'Do you manage paid ads too?', a: 'I run SEO and SEM together; on a 5-brand portfolio average ROAS was 3.2x.' },
              { q: 'Engagement format?', a: 'Long-term contract, short-term contract or per project.' },
            ],
          },
        ),
      },
      {
        slug: { es: 'programas-de-lealtad-crm', en: 'loyalty-programs-crm', fr: 'programmes-fidelite-crm' },
        copy: P(
          {
            title: 'Programas de lealtad y CRM (Braze, Salesforce)',
            metaTitle: 'Programas de lealtad y CRM con Braze y Salesforce | Youssef El Karmi',
            metaDescription: 'Diseño y entrega de programas de lealtad y CRM: Braze, Salesforce Marketing Cloud, segmentación y data lake en BigQuery. Experiencia en retail global de belleza.',
            keywords: ['programa de lealtad', 'consultor CRM', 'Braze', 'Salesforce Marketing Cloud', 'retención de clientes', 'BigQuery'],
            answer: 'Un programa de lealtad bien conectado al CRM aumenta la recompra. Youssef El Karmi fue Product Owner del programa de lealtad de un retailer global de belleza en México, con Braze en 5 canales y un data lake en BigQuery para segmentar y personalizar.',
            forWho: ['Retailers con programa de lealtad que no mueve la recompra.', 'Marcas que van a implementar Braze o Salesforce Marketing Cloud.', 'Equipos con datos de clientes dispersos.'],
            deliverables: ['Roadmap del programa de lealtad', 'Requisitos e integración de Braze o Salesforce', 'Unificación de datos de POS, e-commerce y app', 'Segmentos y journeys', 'UAT y liberaciones por fases'],
            process: [
              { name: 'Datos', text: 'Reviso de dónde vienen los datos de cliente y cómo se cruzan.' },
              { name: 'Diseño', text: 'Defino reglas del programa, segmentos y journeys.' },
              { name: 'Integración', text: 'Especifico payloads y coordino a los proveedores.' },
              { name: 'Lanzamiento', text: 'Libero por fases con UAT y medición.' },
            ],
            proof: pick('es', 'beauty'),
            faq: [
              { q: '¿Qué canales cubre Braze?', a: 'Correo, push, in-app, SMS y más; en un retailer global de belleza integramos 5 canales.' },
              { q: '¿Por qué un data lake?', a: 'Para unir POS, pedidos online, CRM y app en un solo lugar y segmentar con datos completos.' },
              { q: '¿Haces la parte técnica?', a: 'Defino requisitos y especificaciones JSON, y valido datos con SQL; el desarrollo lo hace el equipo o proveedor.' },
            ],
          },
          {
            title: 'Loyalty programmes and CRM (Braze, Salesforce)',
            metaTitle: 'Loyalty Programs & CRM with Braze and Salesforce | Youssef El Karmi',
            metaDescription: 'Design and delivery of loyalty programmes and CRM: Braze, Salesforce Marketing Cloud, segmentation and a BigQuery data lake. Global beauty retail experience.',
            keywords: ['loyalty program', 'CRM consultant', 'Braze', 'Salesforce Marketing Cloud', 'customer retention', 'BigQuery'],
            answer: 'A loyalty programme wired properly into the CRM drives repeat purchase. Youssef El Karmi was Product Owner of a global beauty retailer\'s loyalty programme in Mexico, with 5-channel Braze and a BigQuery data lake for segmentation and personalization.',
            forWho: ['Retailers whose loyalty programme does not move repeat purchase.', 'Brands about to implement Braze or Salesforce Marketing Cloud.', 'Teams with scattered customer data.'],
            deliverables: ['Loyalty programme roadmap', 'Braze or Salesforce requirements and integration', 'Unified POS, e-commerce and app data', 'Segments and journeys', 'Phased UAT and releases'],
            process: [
              { name: 'Data', text: 'I review where customer data comes from and how it joins.' },
              { name: 'Design', text: 'I define programme rules, segments and journeys.' },
              { name: 'Integrate', text: 'I write payload specs and coordinate vendors.' },
              { name: 'Launch', text: 'I release in phases with UAT and measurement.' },
            ],
            proof: pick('en', 'beauty'),
            faq: [
              { q: 'Which channels does Braze cover?', a: 'Email, push, in-app, SMS and more; at a global beauty retailer we integrated 5 channels.' },
              { q: 'Why a data lake?', a: 'To join POS, online orders, CRM and app data in one place and segment on complete data.' },
              { q: 'Do you do the technical part?', a: 'I define requirements and JSON specs and validate data with SQL; the team or vendor builds it.' },
            ],
          },
        ),
      },
      {
        slug: { es: 'optimizacion-de-conversion', en: 'conversion-rate-optimization', fr: 'optimisation-conversion' },
        copy: P(
          {
            title: 'Optimización de conversión (CRO)',
            metaTitle: 'Optimización de conversión (CRO) para e-commerce | Youssef El Karmi',
            metaDescription: 'CRO para tiendas y sitios de servicios: análisis del embudo, pruebas A/B, landing pages y velocidad. +15% de conversión en un portafolio de 5 marcas.',
            keywords: ['optimización de conversión', 'CRO', 'pruebas A/B', 'tasa de conversión e-commerce', 'landing pages', 'UX e-commerce'],
            answer: 'La optimización de conversión (CRO) hace que más visitantes compren o te contacten sin aumentar el tráfico. Youssef El Karmi ha logrado +15% de conversión en e-commerce y rediseñado páginas clave para captar más leads.',
            forWho: ['Tiendas con tráfico pero pocas ventas.', 'Sitios de servicios con pocos formularios completados.', 'Equipos que lanzan cambios sin medir su efecto.'],
            deliverables: ['Análisis del embudo en GA4', 'Mapas de calor y grabaciones (CrazyEgg)', 'Hipótesis priorizadas', 'Pruebas A/B y landing pages', 'Mejoras de velocidad'],
            process: [
              { name: 'Medir', text: 'Encuentro dónde se van los usuarios.' },
              { name: 'Hipótesis', text: 'Propongo cambios y los priorizo.' },
              { name: 'Probar', text: 'Lanzo pruebas A/B o cambios medidos.' },
              { name: 'Escalar', text: 'Extiendo lo que funciona a todo el sitio.' },
            ],
            proof: pick('es', 'portfolio', 'freelance', 'lawFirmPortfolio'),
            faq: [
              { q: '¿Cuánto tráfico necesito para A/B testing?', a: 'Depende de tu conversión; con poco tráfico usamos cambios medidos antes y después.' },
              { q: '¿La velocidad influye en la conversión?', a: 'Sí, y también en el SEO; por eso la incluyo en cada auditoría.' },
              { q: '¿Funciona para sitios de servicios?', a: 'Sí, el objetivo pasa de ventas a formularios o llamadas agendadas.' },
            ],
          },
          {
            title: 'Conversion rate optimization (CRO)',
            metaTitle: 'Conversion Rate Optimization (CRO) for E-commerce | Youssef El Karmi',
            metaDescription: 'CRO for stores and service sites: funnel analysis, A/B tests, landing pages and speed. +15% conversion across a 5-brand portfolio.',
            keywords: ['conversion rate optimization', 'CRO', 'A/B testing', 'ecommerce conversion rate', 'landing pages', 'ecommerce UX'],
            answer: 'Conversion rate optimization (CRO) gets more visitors to buy or contact you without more traffic. Youssef El Karmi has delivered a 15% conversion lift in e-commerce and redesigned key pages to capture more leads.',
            forWho: ['Stores with traffic but few sales.', 'Service sites with few completed forms.', 'Teams that ship changes without measuring them.'],
            deliverables: ['GA4 funnel analysis', 'Heatmaps and recordings (CrazyEgg)', 'Prioritized hypotheses', 'A/B tests and landing pages', 'Speed improvements'],
            process: [
              { name: 'Measure', text: 'I find where users drop off.' },
              { name: 'Hypothesize', text: 'I propose changes and prioritize them.' },
              { name: 'Test', text: 'I run A/B tests or measured changes.' },
              { name: 'Scale', text: 'I roll out what works across the site.' },
            ],
            proof: pick('en', 'portfolio', 'freelance', 'lawFirmPortfolio'),
            faq: [
              { q: 'How much traffic do I need for A/B testing?', a: 'It depends on your conversion rate; with low traffic we use measured before/after changes.' },
              { q: 'Does speed affect conversion?', a: 'Yes, and SEO too; that is why it is part of every audit.' },
              { q: 'Does it work for service sites?', a: 'Yes, the goal shifts from sales to forms or booked calls.' },
            ],
          },
        ),
      },
    ],
  },

  /* ------------------------------------------------------------- WEB & SOFTWARE */
  {
    slug: { es: 'web-y-software', en: 'web-and-software', fr: 'web-et-logiciel' },
    cmsSlug: 'web-y-software',
    copy: P(
      {
        title: 'Desarrollo web, software e IA para negocios',
        metaTitle: 'Desarrollo web rápido, IA y software para negocios | Youssef El Karmi',
        metaDescription: 'Sitios rápidos con Next.js y Payload CMS, automatización con IA (Claude) y tableros de datos. Producto y tecnología en un solo responsable.',
        keywords: ['desarrollo web Next.js', 'automatización con IA', 'consultor de inteligencia artificial', 'sitio web rápido SEO', 'Payload CMS', 'dashboards de datos'],
        answer: 'Youssef El Karmi construye sitios rápidos con Next.js y Payload CMS, automatizaciones con IA y tableros de datos para empresas. Une la visión de producto con la ejecución técnica, como en una plataforma de negociación con IA que lanzó para un despacho de abogados.',
        forWho: ['Negocios con un sitio lento o difícil de actualizar.', 'Equipos con tareas repetitivas que la IA puede resolver.', 'Dirección que necesita sus números en un solo tablero.'],
        deliverables: ['Sitios Next.js con CMS y SEO técnico', 'Automatizaciones y asistentes con IA', 'Tableros de KPIs con SQL y APIs', 'Despliegue en servidor propio (VPS)', 'Documentación y traspaso'],
        process: [
          { name: 'Alcance', text: 'Definimos qué resolver y cómo medirlo.' },
          { name: 'Diseño', text: 'Prototipo el flujo y la arquitectura.' },
          { name: 'Construcción', text: 'Desarrollo en entregas cortas y revisables.' },
          { name: 'Puesta en marcha', text: 'Despliego, mido y documento.' },
        ],
        proof: pick('es', 'lawFirm', 'lawFirmKpi', 'food'),
        faq: [
          { q: '¿Con qué tecnologías trabajas?', a: 'Next.js, React, Payload CMS, PostgreSQL, Docker, APIs REST, SQL, BigQuery y la API de Claude (Anthropic).' },
          { q: '¿El sitio será rápido y bueno para SEO?', a: 'Sí, el SEO técnico y la velocidad son parte del alcance desde el inicio.' },
          { q: '¿Puedo editar el contenido yo mismo?', a: 'Sí, con un CMS como Payload que te deja editar páginas, artículos y productos.' },
        ],
      },
      {
        title: 'Web development, software and AI for business',
        metaTitle: 'Fast Web Development, AI & Software for Business | Youssef El Karmi',
        metaDescription: 'Fast sites with Next.js and Payload CMS, AI automation (Claude) and data dashboards. Product and engineering in one owner.',
        keywords: ['Next.js development', 'AI automation', 'AI consultant', 'fast SEO website', 'Payload CMS', 'data dashboards'],
        answer: 'Youssef El Karmi builds fast sites with Next.js and Payload CMS, AI automations and data dashboards for companies. He combines product thinking with technical execution, as with an AI-powered negotiation platform he launched for a law firm.',
        forWho: ['Businesses with a slow or hard-to-update website.', 'Teams with repetitive tasks AI can handle.', 'Leadership that needs its numbers in one dashboard.'],
        deliverables: ['Next.js sites with CMS and technical SEO', 'AI automations and assistants', 'KPI dashboards with SQL and APIs', 'Deployment on your own server (VPS)', 'Documentation and handover'],
        process: [
          { name: 'Scope', text: 'We define what to solve and how to measure it.' },
          { name: 'Design', text: 'I prototype the flow and architecture.' },
          { name: 'Build', text: 'I develop in short, reviewable increments.' },
          { name: 'Launch', text: 'I deploy, measure and document.' },
        ],
        proof: pick('en', 'lawFirm', 'lawFirmKpi', 'food'),
        faq: [
          { q: 'Which technologies do you use?', a: 'Next.js, React, Payload CMS, PostgreSQL, Docker, REST APIs, SQL, BigQuery and the Claude API (Anthropic).' },
          { q: 'Will the site be fast and SEO-friendly?', a: 'Yes, technical SEO and speed are in scope from day one.' },
          { q: 'Can I edit the content myself?', a: 'Yes, with a CMS like Payload that lets you edit pages, posts and products.' },
        ],
      },
    ),
    subs: [
      {
        slug: { es: 'desarrollo-web-nextjs', en: 'nextjs-web-development', fr: 'developpement-web-nextjs' },
        copy: P(
          {
            title: 'Desarrollo web con Next.js y Payload CMS',
            metaTitle: 'Desarrollo web con Next.js y Payload CMS | Youssef El Karmi',
            metaDescription: 'Sitios web rápidos con Next.js y Payload CMS: SEO técnico, multilingüe, schema, Core Web Vitals y despliegue en tu propio servidor.',
            keywords: ['desarrollo web Next.js', 'Payload CMS', 'sitio web rápido', 'desarrollo web SEO', 'sitio multilingüe', 'Core Web Vitals'],
            answer: 'Un sitio con Next.js y Payload CMS carga rápido, posiciona bien y se edita fácil. Youssef El Karmi construye sitios así con SEO técnico, varios idiomas y despliegue en servidor propio.',
            forWho: ['Consultores y marcas personales.', 'Empresas con un WordPress lento o inseguro.', 'Negocios que necesitan varios idiomas.'],
            deliverables: ['Sitio Next.js con Payload CMS', 'SEO técnico, schema y sitemaps', 'Versión en varios idiomas con hreflang', 'Modo claro y oscuro, accesible', 'Despliegue con Docker en VPS'],
            process: [
              { name: 'Contenido', text: 'Ordenamos páginas, mensajes y palabras clave.' },
              { name: 'Diseño', text: 'Diseño un sistema visual propio.' },
              { name: 'Desarrollo', text: 'Construyo con revisión en un sitio de pruebas.' },
              { name: 'Publicación', text: 'Publico, verifico velocidad y doy de alta en Search Console.' },
            ],
            proof: pick('es', 'food', 'jewellerySchema'),
            faq: [
              { q: '¿Por qué Next.js y no WordPress?', a: 'Más velocidad, más seguridad y control total del SEO técnico; Payload da un panel de edición sencillo.' },
              { q: '¿Necesito pagar licencias?', a: 'No, Next.js y Payload son de código abierto; solo pagas el servidor.' },
              { q: '¿Cuánto tarda un sitio?', a: 'Un sitio de marca personal o servicios suele tomar de dos a seis semanas.' },
            ],
          },
          {
            title: 'Web development with Next.js and Payload CMS',
            metaTitle: 'Next.js & Payload CMS Web Development | Youssef El Karmi',
            metaDescription: 'Fast websites with Next.js and Payload CMS: technical SEO, multilingual, schema, Core Web Vitals and deployment on your own server.',
            keywords: ['Next.js development', 'Payload CMS', 'fast website', 'SEO web development', 'multilingual website', 'Core Web Vitals'],
            answer: 'A Next.js and Payload CMS site loads fast, ranks well and is easy to edit. Youssef El Karmi builds sites like this with technical SEO, multiple languages and deployment on your own server.',
            forWho: ['Consultants and personal brands.', 'Companies with a slow or insecure WordPress site.', 'Businesses that need several languages.'],
            deliverables: ['Next.js site with Payload CMS', 'Technical SEO, schema and sitemaps', 'Multilingual version with hreflang', 'Accessible light and dark modes', 'Docker deployment on a VPS'],
            process: [
              { name: 'Content', text: 'We organize pages, messages and keywords.' },
              { name: 'Design', text: 'I design a custom visual system.' },
              { name: 'Build', text: 'I build with review on a staging site.' },
              { name: 'Publish', text: 'I publish, check speed and register in Search Console.' },
            ],
            proof: pick('en', 'food', 'jewellerySchema'),
            faq: [
              { q: 'Why Next.js instead of WordPress?', a: 'More speed, more security and full control of technical SEO; Payload gives a simple editing panel.' },
              { q: 'Do I pay for licences?', a: 'No, Next.js and Payload are open source; you only pay for the server.' },
              { q: 'How long does a site take?', a: 'A personal-brand or services site usually takes two to six weeks.' },
            ],
          },
        ),
      },
      {
        slug: { es: 'automatizacion-con-ia', en: 'ai-automation', fr: 'automatisation-ia' },
        copy: P(
          {
            title: 'Automatización e IA para negocios (Claude, agentes de voz)',
            metaTitle: 'Automatización con IA para empresas | Youssef El Karmi',
            metaDescription: 'Automatización con inteligencia artificial: flujos con Claude (Anthropic), agentes de voz, CRM con IA y plataformas de negociación con IA. Producto e IA aplicada.',
            keywords: ['automatización con IA', 'consultor de inteligencia artificial', 'IA para empresas', 'agentes de IA', 'Claude API', 'agente de voz IA'],
            answer: 'La automatización con IA quita trabajo repetitivo y acelera decisiones. Youssef El Karmi ha dirigido como producto sistemas de IA en operación: una plataforma de negociación con IA, un CRM para BDR con IA y evaluaciones de agentes de voz.',
            forWho: ['Equipos con tareas manuales repetitivas.', 'Empresas que quieren usar IA pero no saben por dónde empezar.', 'Áreas de atención, ventas o capacitación.'],
            deliverables: ['Mapa de oportunidades de IA', 'Prototipo con la API de Claude', 'Integración con tu CRM o sistemas', 'Evaluación de agentes de voz', 'Métricas de ahorro y calidad'],
            process: [
              { name: 'Oportunidades', text: 'Detecto tareas donde la IA ahorra más tiempo.' },
              { name: 'Prototipo', text: 'Construyo una prueba rápida con datos reales.' },
              { name: 'Integración', text: 'La conecto a tus herramientas y procesos.' },
              { name: 'Control', text: 'Mido calidad y ajusto con el equipo.' },
            ],
            proof: pick('es', 'lawFirm'),
            faq: [
              { q: '¿Qué modelos usas?', a: 'Principalmente Claude de Anthropic; tengo el certificado Claude 101.' },
              { q: '¿Mis datos están seguros?', a: 'Diseñamos el flujo para enviar solo lo necesario y respetar tus políticas.' },
              { q: '¿Cuánto tarda un prototipo?', a: 'Normalmente de una a tres semanas.' },
            ],
          },
          {
            title: 'AI automation for business (Claude, voice agents)',
            metaTitle: 'AI Automation for Business | Youssef El Karmi',
            metaDescription: 'AI automation: workflows with Claude (Anthropic), voice agents, AI-powered CRM and AI negotiation platforms. Product leadership plus applied AI.',
            keywords: ['AI automation', 'AI consultant', 'AI for business', 'AI agents', 'Claude API', 'voice AI agent'],
            answer: 'AI automation removes repetitive work and speeds up decisions. Youssef El Karmi has product-led AI systems in production: an AI negotiation platform, an AI-powered BDR CRM and voice AI agent assessments.',
            forWho: ['Teams with repetitive manual tasks.', 'Companies that want to use AI but do not know where to start.', 'Support, sales or training departments.'],
            deliverables: ['AI opportunity map', 'Prototype on the Claude API', 'Integration with your CRM or systems', 'Voice agent assessment', 'Time-saved and quality metrics'],
            process: [
              { name: 'Opportunities', text: 'I find tasks where AI saves the most time.' },
              { name: 'Prototype', text: 'I build a quick test on real data.' },
              { name: 'Integrate', text: 'I connect it to your tools and processes.' },
              { name: 'Control', text: 'I measure quality and tune it with the team.' },
            ],
            proof: pick('en', 'lawFirm'),
            faq: [
              { q: 'Which models do you use?', a: 'Mainly Claude by Anthropic; I hold the Claude 101 certificate.' },
              { q: 'Is my data safe?', a: 'We design the flow to send only what is needed and respect your policies.' },
              { q: 'How long does a prototype take?', a: 'Usually one to three weeks.' },
            ],
          },
        ),
      },
      {
        slug: { es: 'dashboards-y-datos', en: 'dashboards-and-data', fr: 'tableaux-de-bord-donnees' },
        copy: P(
          {
            title: 'Tableros de KPIs y datos (SQL, BigQuery, Looker Studio)',
            metaTitle: 'Dashboards de KPIs con SQL, BigQuery y Looker Studio | Youssef El Karmi',
            metaDescription: 'Tableros de KPIs que unen marketing, ventas y operación: SQL, APIs REST, BigQuery, GA4 y Looker Studio. Números claros para dirección.',
            keywords: ['dashboard de KPIs', 'Looker Studio', 'BigQuery', 'tablero de ventas', 'business intelligence', 'reportes SQL'],
            answer: 'Un tablero de KPIs reúne tus números de marketing, ventas y operación en un solo lugar. Youssef El Karmi ha construido tableros que unen datos de varias fuentes con SQL y APIs, reportando directo a la dirección.',
            forWho: ['Dirección que arma reportes a mano cada semana.', 'Equipos con datos en muchas herramientas.', 'E-commerce que necesita ver ventas, tráfico y retención juntos.'],
            deliverables: ['Definición de KPIs', 'Conexión de fuentes (APIs, bases, GA4)', 'Modelo de datos en SQL o BigQuery', 'Tablero en Looker Studio', 'Capacitación al equipo'],
            process: [
              { name: 'Preguntas', text: 'Definimos qué decisiones debe apoyar el tablero.' },
              { name: 'Fuentes', text: 'Conecto y limpio los datos.' },
              { name: 'Tablero', text: 'Diseño vistas claras para cada rol.' },
              { name: 'Uso', text: 'Acompaño las primeras semanas de uso.' },
            ],
            proof: pick('es', 'lawFirmKpi', 'beauty'),
            faq: [
              { q: '¿Qué herramientas usas?', a: 'SQL, BigQuery, GA4, Search Console, APIs REST y Looker Studio.' },
              { q: '¿Se actualiza solo?', a: 'Sí, el tablero se alimenta automáticamente de las fuentes conectadas.' },
              { q: '¿Necesito BigQuery?', a: 'No siempre; para pocas fuentes basta con Looker Studio y conectores.' },
            ],
          },
          {
            title: 'KPI dashboards and data (SQL, BigQuery, Looker Studio)',
            metaTitle: 'KPI Dashboards with SQL, BigQuery & Looker Studio | Youssef El Karmi',
            metaDescription: 'KPI dashboards that join marketing, sales and operations: SQL, REST APIs, BigQuery, GA4 and Looker Studio. Clear numbers for leadership.',
            keywords: ['KPI dashboard', 'Looker Studio', 'BigQuery', 'sales dashboard', 'business intelligence', 'SQL reporting'],
            answer: 'A KPI dashboard brings your marketing, sales and operations numbers into one place. Youssef El Karmi has built dashboards joining multiple sources with SQL and APIs, reporting directly to leadership.',
            forWho: ['Leadership building reports by hand every week.', 'Teams with data spread across many tools.', 'E-commerce teams that need sales, traffic and retention together.'],
            deliverables: ['KPI definitions', 'Source connections (APIs, databases, GA4)', 'Data model in SQL or BigQuery', 'Looker Studio dashboard', 'Team training'],
            process: [
              { name: 'Questions', text: 'We define which decisions the dashboard must support.' },
              { name: 'Sources', text: 'I connect and clean the data.' },
              { name: 'Dashboard', text: 'I design clear views for each role.' },
              { name: 'Adoption', text: 'I support the first weeks of use.' },
            ],
            proof: pick('en', 'lawFirmKpi', 'beauty'),
            faq: [
              { q: 'Which tools do you use?', a: 'SQL, BigQuery, GA4, Search Console, REST APIs and Looker Studio.' },
              { q: 'Does it update itself?', a: 'Yes, the dashboard feeds automatically from connected sources.' },
              { q: 'Do I need BigQuery?', a: 'Not always; for a few sources Looker Studio with connectors is enough.' },
            ],
          },
        ),
      },
    ],
  },
]

/* French copy: same structure, with the proof points taken from the shared list above. */
const proofKeyByEn = new Map(Object.entries(proof).map(([k, v]) => [v.en, k as keyof typeof proof]))
for (const page of SERVICE_PAGES.flatMap((s) => [s, ...s.subs])) {
  const fr = FR_SERVICE_PAGES[page.slug.es]
  if (!fr) continue
  const keys = page.copy.en.proof.map((t) => proofKeyByEn.get(t)).filter((k): k is keyof typeof proof => Boolean(k))
  page.copy.fr = { ...fr.copy, proof: pick('fr', ...keys) }
}

export const findService = (locale: Locale, slug: string) => SERVICE_PAGES.find((s) => s.slug[locale] === slug)
export const findSub = (locale: Locale, service: ServicePage, slug: string) => service.subs.find((s) => s.slug[locale] === slug)
/** The page a slug belongs to in any language: old links could mix one language's prefix with another's slug. */
export const findServiceAnyLocale = (slug: string) => SERVICE_PAGES.find((s) => Object.values(s.slug).includes(slug))
export const findSubAnyLocale = (service: ServicePage, slug: string) => service.subs.find((s) => Object.values(s.slug).includes(slug))
/** Slug of every service page in each language, small enough for the language switcher in the browser. */
export const SERVICE_SLUGS: L<string>[] = SERVICE_PAGES.flatMap((s) => [s.slug, ...s.subs.map((x) => x.slug)])
export const servicePath = (locale: Locale, s: ServicePage, sub?: SubService) => `/services/${s.slug[locale]}${sub ? `/${sub.slug[locale]}` : ''}`

/** Which service a blog category leads to (internal links from articles). */
const SERVICE_BY_CATEGORY: Record<string, string> = {
  'product-management': 'consultoria-de-producto',
  ecommerce: 'ecommerce-y-crm',
  'crm-lealtad': 'ecommerce-y-crm',
  'seo-geo': 'seo-y-geo',
  'ia-para-negocios': 'web-y-software',
  'experiencia-profesional': 'ecommerce-y-crm',
  'automatizacion-ia': 'web-y-software',
  'marketing-automation-ia': 'web-y-software',
  'meetups-merida': 'web-y-software',
}
export const serviceForCategory = (slug?: string | null) =>
  slug ? SERVICE_PAGES.find((p) => p.cmsSlug === SERVICE_BY_CATEGORY[slug]) : undefined

/** Blog categories whose articles belong on a service page (internal links from services to articles). */
export const categoriesForService = (s: ServicePage) =>
  Object.entries(SERVICE_BY_CATEGORY)
    .filter(([, svc]) => svc === s.cmsSlug)
    .map(([cat]) => cat)
