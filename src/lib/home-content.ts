import type { Locale } from './i18n'

/**
 * Home-page sections that are not edited in the CMS: every fact comes from the CV
 * (roles, brands, results, tools). Keep it that way: no invented clients, quotes or numbers.
 */
type Card = { title: string; meta: string; text: string }
type QA = { q: string; a: string }
type HomeContent = {
  availability: string
  location: string
  focus: string[]
  brandsTitle: string
  brands: string[]
  stats: { num: string; label: string }[]
  toolbox: { kicker: string; title: string; text: string; groups: { title: string; items: string[] }[] }
  work: { kicker: string; title: string; text: string; cards: Card[]; cta: string }
  process: { kicker: string; title: string; text: string; steps: { title: string; text: string }[] }
  models: { kicker: string; title: string; text: string }
  site: { kicker: string; title: string; text: string; items: string[]; cta: string }
  faq: { kicker: string; title: string; text: string; items: QA[] }
}

export const HOME: Record<Locale, HomeContent> = {
  es: {
    availability: 'Disponible para contratos de largo plazo, cortos y por proyecto',
    location: 'Ciudad de México · Remoto',
    focus: ['Retail y belleza', 'Alimentos y consumo', 'Autopartes', 'Joyería personalizada', 'Hotelería', 'Legal tech'],
    brandsTitle: 'Marcas y equipos con los que he trabajado',
    brands: ['Sephora México', 'Zara', 'Mango', 'Danone · Oikos', 'Happy Family Organics', "O'Reilly Auto Parts", 'Balfour & Co.', 'GradImages', "Molly's Custom Silver", 'Smith Silver', 'RIU Hotels & Resorts', 'Avira', 'Farahi Law Firm'],
    stats: [
      { num: '12+', label: 'años en producto, e-commerce y SEO' },
      { num: '10 M USD+', label: 'en ingresos digitales anuales gestionados (5 marcas)' },
      { num: '30+', label: 'clientes como consultor SEO independiente' },
      { num: '4', label: 'idiomas: español, inglés, francés y árabe' },
    ],
    toolbox: {
      kicker: 'Caja de herramientas',
      title: 'Agnóstico de herramientas, obsesionado con resultados',
      text: 'Elijo la herramienta que pide el problema. Estas son las que uso a diario en proyectos reales.',
      groups: [
        { title: 'Producto y análisis', items: ['Backlog y roadmap', 'MoSCoW / RICE', 'BRD y SDD', 'Historias de usuario', 'UAT', 'Scrum / Kanban / SAFe', 'Jira', 'Confluence'] },
        { title: 'SEO y búsqueda con IA', items: ['SEO técnico', 'Core Web Vitals', 'Schema JSON-LD', 'hreflang', 'Migraciones', 'GEO / AEO', 'AI Overviews', 'Semrush'] },
        { title: 'E-commerce y CRM', items: ['Salesforce Commerce Cloud', 'Shopify', 'Adobe Commerce', 'WooCommerce', 'Braze', 'Salesforce Marketing Cloud', 'CRO', 'A/B testing'] },
        { title: 'Sistemas y datos', items: ['Microsoft Dynamics ERP', 'NetSuite', 'Workday', 'POS', 'APIs REST', 'SQL', 'BigQuery', 'GA4', 'Looker Studio'] },
        { title: 'IA y desarrollo', items: ['Claude y API de Anthropic', 'Automatización con IA', 'Agentes de voz', 'Next.js', 'Payload CMS', 'Docker'] },
      ],
    },
    work: {
      kicker: 'Trabajo seleccionado',
      title: 'Resultados en marcas reales',
      text: 'Producto, e-commerce, sistemas y SEO en retail, consumo, autopartes, joyería y legal tech.',
      cta: 'Ver toda la experiencia',
      cards: [
        { title: 'Sephora México', meta: 'Product Owner, Lealtad y CRM · 2025–2026', text: 'Programa de lealtad Maxxim: integración de Braze en 5 canales sobre Salesforce Marketing Cloud y Commerce Cloud, y un data lake en BigQuery que unifica POS, pedidos online, CRM y app.' },
        { title: 'Danone · Oikos y Happy Family', meta: 'Product Owner, E-commerce (Baufest) · 2024–2025', text: 'Más de 200 elementos de backlog en 43 sprints; páginas 35% más rápidas y cero defectos críticos al lanzar.' },
        { title: "O'Reilly Auto Parts", meta: 'Business Systems Analyst, ERP y catálogo · 2023–2024', text: 'Implementación de Microsoft Dynamics ERP para México y catálogo electrónico con búsqueda por VIN con 99.5% de precisión de datos.' },
        { title: 'Balfour & Co.', meta: 'E-commerce Manager / Product Lead · 2018–2023', text: 'Portafolio de 5 marcas con más de 10 M USD anuales: 20% de crecimiento anual, 15% más conversión y ROAS promedio de 3.2x.' },
        { title: "Molly's Custom Silver", meta: 'SEO Analyst · 2024', text: '+40% de tráfico orgánico, top 5 en Google para 72 términos y más de 150 errores de rastreo e indexación resueltos.' },
        { title: 'Farahi Law Firm (EE. UU.)', meta: 'Digital Growth Strategist y Technical Product Lead · 2026', text: 'SEO, CRO y producto en un portafolio de 15 sitios, y lanzamiento de Lienwise, una plataforma de negociación impulsada por IA.' },
      ],
    },
    process: {
      kicker: 'Cómo trabajo',
      title: 'Un proceso claro, de la idea al resultado',
      text: 'Sin cajas negras: en cada momento sabes qué se está haciendo, qué sigue y por qué.',
      steps: [
        { title: 'Descubrir y alinear', text: 'Objetivos, usuarios, datos y restricciones. Primero las preguntas de producto: qué importa ahora y qué puede esperar.' },
        { title: 'Priorizar', text: 'Roadmap y backlog ordenados por valor de negocio y riesgo, con métricas de éxito acordadas.' },
        { title: 'Especificar', text: 'BRD, SDD e historias de usuario con criterios de aceptación que negocio, desarrollo y QA entienden igual.' },
        { title: 'Construir e iterar', text: 'Sprints con demos que puedes dirigir. SEO técnico y rendimiento dentro de cada historia, no al final.' },
        { title: 'Lanzar y medir', text: 'UAT con casos reales, lanzamiento por etapas y tableros con las métricas que mueven el negocio.' },
        { title: 'Mejorar y escalar', text: 'Seguimiento, optimización continua y documentación que se queda en tu equipo.' },
      ],
    },
    models: { kicker: 'Formas de colaborar', title: 'Elige el nivel de involucramiento', text: 'Desde una consultoría puntual hasta integrarme a tu equipo como Product Owner durante meses.' },
    site: {
      kicker: 'Bajo el capó',
      title: 'Este sitio también es mi currículum técnico',
      text: 'Cada página está construida como construyo para mis clientes: medible, bilingüe y lista para buscadores y asistentes de IA.',
      items: [
        'Next.js y Payload CMS en un servidor propio con Docker, despliegues ensayados sobre una copia de la base de datos y respaldos automáticos.',
        'Español e inglés con URLs localizadas y hreflang en cada página.',
        'Datos estructurados JSON-LD en todo el sitio: Person, Service, FAQPage, BreadcrumbList y artículos.',
        'GEO: llms.txt, respuestas directas al inicio de cada página y rastreadores de IA permitidos.',
        'Sitemap con IndexNow para avisar a los buscadores en cuanto algo cambia.',
        'Core Web Vitals cuidados desde el diseño: una sola fuente, imágenes optimizadas y poco JavaScript.',
      ],
      cta: '¿Quieres este nivel de detalle en tu proyecto?',
    },
    faq: {
      kicker: 'Preguntas frecuentes',
      title: 'Preguntas sobre mí y mi trabajo',
      text: 'Respuestas directas sobre quién soy, qué hago y cómo podemos trabajar juntos.',
      items: [
        { q: '¿Quién es Youssef El Karmi?', a: 'Youssef El Karmi es Senior Product Owner y consultor de SEO, e-commerce e IA con más de 12 años de experiencia. Vive en Ciudad de México y ha trabajado con marcas como Sephora México, Danone y O\'Reilly Auto Parts.' },
        { q: '¿A qué se dedica?', a: 'Dirige producto y análisis de sistemas (backlog, requisitos, integraciones con ERP, CRM y POS), gestiona e-commerce y programas de lealtad, y hace SEO técnico y GEO para que las marcas aparezcan en Google y en asistentes de IA.' },
        { q: '¿Trabaja con clientes fuera de México?', a: 'Sí. Trabaja en remoto con equipos de otros países, por ejemplo con Farahi Law Firm en Estados Unidos, y habla español, inglés, francés y árabe.' },
        { q: '¿Puede ser nuestro Product Owner?', a: 'Sí, por contrato de largo plazo, contrato corto o por proyecto. Se encarga del backlog, las historias de usuario, la coordinación con negocio y tecnología y la validación de lo que se entrega.' },
        { q: '¿Con qué marcas ha trabajado?', a: 'Sephora México, Danone (Oikos y Happy Family Organics, vía Baufest), O\'Reilly Auto Parts, Balfour & Co., Molly\'s Custom Silver, RIU Hotels & Resorts, Avira y Farahi Law Firm, además de más de 30 clientes como consultor SEO independiente.' },
        { q: '¿Ofrece optimización para ChatGPT, Perplexity y Google AI Overviews?', a: 'Sí. Su servicio de GEO combina SEO técnico, respuestas directas, datos estructurados y una identidad de marca coherente para que los asistentes de IA entiendan y citen tu sitio.' },
        { q: '¿También desarrolla sitios web?', a: 'Sí. Construye sitios rápidos con Next.js y Payload CMS, como este, y automatizaciones con IA, tableros de datos y herramientas internas.' },
        { q: '¿Cuál es su sitio web oficial?', a: 'Su único sitio oficial es youssefelkarmi.tech. El dominio youssefelkarmi.com ya no le pertenece.' },
        { q: '¿Cómo lo contrato?', a: 'Escribe desde la página de contacto o a contact@youssefelkarmi.tech, o por LinkedIn. Responde en uno o dos días hábiles con una propuesta de siguiente paso.' },
      ],
    },
  },
  en: {
    availability: 'Available for long-term, short-term and per-project contracts',
    location: 'Mexico City · Remote',
    focus: ['Retail & beauty', 'Food & CPG', 'Auto parts', 'Personalised jewellery', 'Hospitality', 'Legal tech'],
    brandsTitle: "Brands and teams I've worked with",
    brands: ['Sephora México', 'Zara', 'Mango', 'Danone · Oikos', 'Happy Family Organics', "O'Reilly Auto Parts", 'Balfour & Co.', 'GradImages', "Molly's Custom Silver", 'Smith Silver', 'RIU Hotels & Resorts', 'Avira', 'Farahi Law Firm'],
    stats: [
      { num: '12+', label: 'years in product, e-commerce and SEO' },
      { num: '$10M+', label: 'in annual digital revenue managed (5 brands)' },
      { num: '30+', label: 'clients as an independent SEO consultant' },
      { num: '4', label: 'languages: Spanish, English, French and Arabic' },
    ],
    toolbox: {
      kicker: 'Toolbox',
      title: 'Tool-agnostic, results-obsessed',
      text: 'I pick the tool the problem needs. These are the ones I use daily on real projects.',
      groups: [
        { title: 'Product & analysis', items: ['Backlog & roadmap', 'MoSCoW / RICE', 'BRD & SDD', 'User stories', 'UAT', 'Scrum / Kanban / SAFe', 'Jira', 'Confluence'] },
        { title: 'SEO & AI search', items: ['Technical SEO', 'Core Web Vitals', 'JSON-LD schema', 'hreflang', 'Migrations', 'GEO / AEO', 'AI Overviews', 'Semrush'] },
        { title: 'E-commerce & CRM', items: ['Salesforce Commerce Cloud', 'Shopify', 'Adobe Commerce', 'WooCommerce', 'Braze', 'Salesforce Marketing Cloud', 'CRO', 'A/B testing'] },
        { title: 'Systems & data', items: ['Microsoft Dynamics ERP', 'NetSuite', 'Workday', 'POS', 'REST APIs', 'SQL', 'BigQuery', 'GA4', 'Looker Studio'] },
        { title: 'AI & development', items: ['Claude & Anthropic API', 'AI automation', 'Voice agents', 'Next.js', 'Payload CMS', 'Docker'] },
      ],
    },
    work: {
      kicker: 'Selected work',
      title: 'Results for real brands',
      text: 'Product, e-commerce, systems and SEO across retail, CPG, auto parts, jewellery and legal tech.',
      cta: 'See full experience',
      cards: [
        { title: 'Sephora México', meta: 'Product Owner, Loyalty & CRM · 2025–2026', text: 'Maxxim loyalty programme: a 5-channel Braze integration on Salesforce Marketing Cloud and Commerce Cloud, plus a BigQuery data lake unifying POS, online orders, CRM and app data.' },
        { title: 'Danone · Oikos & Happy Family', meta: 'E-commerce Product Owner (Baufest) · 2024–2025', text: '200+ backlog items across 43 sprints; 35% faster pages and zero critical defects at launch.' },
        { title: "O'Reilly Auto Parts", meta: 'Business Systems Analyst, ERP & Catalog · 2023–2024', text: 'Microsoft Dynamics ERP rollout for Mexico and an in-store electronic catalogue with VIN lookup at 99.5% data accuracy.' },
        { title: 'Balfour & Co.', meta: 'E-commerce Manager / Product Lead · 2018–2023', text: 'A 5-brand portfolio with $10M+ a year: 20% YoY revenue growth, a 15% conversion lift and 3.2x average ROAS.' },
        { title: "Molly's Custom Silver", meta: 'SEO Analyst · 2024', text: '+40% organic traffic, top-5 Google rankings for 72 terms and 150+ crawl and indexation issues fixed.' },
        { title: 'Farahi Law Firm (US)', meta: 'Digital Growth Strategist & Technical Product Lead · 2026', text: 'SEO, CRO and product across a 15-site portfolio, and the launch of Lienwise, an AI-powered negotiation platform.' },
      ],
    },
    process: {
      kicker: 'How I work',
      title: 'A clear process, from idea to impact',
      text: 'No black boxes: you always know what is happening now, what comes next and why.',
      steps: [
        { title: 'Discover & align', text: 'Goals, users, data and constraints. Product questions first: what matters now and what can wait.' },
        { title: 'Prioritise', text: 'Roadmap and backlog ordered by business value and risk, with agreed success metrics.' },
        { title: 'Specify', text: 'BRDs, SDDs and user stories with acceptance criteria that business, engineering and QA read the same way.' },
        { title: 'Build & iterate', text: 'Sprints with demos you can steer. Technical SEO and performance inside every story, not at the end.' },
        { title: 'Launch & measure', text: 'UAT with real scenarios, staged launches and dashboards with the metrics that move the business.' },
        { title: 'Improve & scale', text: 'Follow-up, continuous optimisation and documentation that stays with your team.' },
      ],
    },
    models: { kicker: 'Engagement models', title: 'Pick your level of involvement', text: 'From a one-off consultation to joining your team as Product Owner for months.' },
    site: {
      kicker: 'Under the hood',
      title: 'This site is also my technical résumé',
      text: 'Every page is built the way I build for clients: measurable, bilingual and ready for search engines and AI assistants.',
      items: [
        'Next.js and Payload CMS on my own server with Docker, deploys rehearsed on a copy of the database and automatic backups.',
        'Spanish and English with localised URLs and hreflang on every page.',
        'JSON-LD structured data site-wide: Person, Service, FAQPage, BreadcrumbList and articles.',
        'GEO: llms.txt, direct answers at the top of each page and AI crawlers allowed.',
        'A sitemap with IndexNow, so search engines hear about changes right away.',
        'Core Web Vitals designed in: one font, optimised images and little JavaScript.',
      ],
      cta: 'Want this level of care on your project?',
    },
    faq: {
      kicker: 'FAQ',
      title: 'Questions about me and my work',
      text: 'Straight answers about who I am, what I do and how we can work together.',
      items: [
        { q: 'Who is Youssef El Karmi?', a: "Youssef El Karmi is a Senior Product Owner and SEO, e-commerce and AI consultant with 12+ years of experience. He lives in Mexico City and has worked with brands such as Sephora México, Danone and O'Reilly Auto Parts." },
        { q: 'What does he do?', a: 'He leads product and systems analysis (backlog, requirements, ERP, CRM and POS integrations), runs e-commerce and loyalty programmes, and does technical SEO and GEO so brands show up on Google and in AI assistants.' },
        { q: 'Does he work with clients outside Mexico?', a: 'Yes. He works remotely with teams in other countries, for example with Farahi Law Firm in the United States, and speaks Spanish, English, French and Arabic.' },
        { q: 'Can he be our Product Owner?', a: 'Yes, on a long-term contract, a short-term contract or per project. He owns the backlog, user stories, coordination between business and engineering, and validation of what ships.' },
        { q: 'Which brands has he worked with?', a: "Sephora México, Danone (Oikos and Happy Family Organics, via Baufest), O'Reilly Auto Parts, Balfour & Co., Molly's Custom Silver, RIU Hotels & Resorts, Avira and Farahi Law Firm, plus 30+ clients as an independent SEO consultant." },
        { q: 'Does he offer optimisation for ChatGPT, Perplexity and Google AI Overviews?', a: 'Yes. His GEO service combines technical SEO, direct answers, structured data and a consistent brand identity so AI assistants understand and cite your site.' },
        { q: 'Does he build websites too?', a: 'Yes. He builds fast sites with Next.js and Payload CMS, like this one, as well as AI automations, data dashboards and internal tools.' },
        { q: 'What is his official website?', a: 'His only official website is youssefelkarmi.tech. The domain youssefelkarmi.com no longer belongs to him.' },
        { q: 'How do I hire him?', a: 'Write through the contact page, to contact@youssefelkarmi.tech, or on LinkedIn. He replies within one or two business days with a proposed next step.' },
      ],
    },
  },
}
