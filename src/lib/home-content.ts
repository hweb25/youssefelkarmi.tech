import type { Locale } from './i18n'
import { scale } from './scale'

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
    brandsTitle: 'Industrias en las que he trabajado',
    brands: ['Retail de belleza', 'Moda', 'Alimentos y consumo', 'Autopartes', 'E-commerce multimarca', 'Fotografía de graduación', 'Joyería', 'Hotelería', 'Ciberseguridad', 'Legal tech'],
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
        { title: `Retailer global de belleza (México)${scale('beauty', 'es')}`, meta: 'Product Owner, Lealtad y CRM · 2025–2026', text: 'Programa de lealtad: integración de Braze en 5 canales sobre Salesforce Marketing Cloud y Commerce Cloud, y un data lake en BigQuery que unifica POS, pedidos online, CRM y app.' },
        { title: `Grupo global de alimentos · 2 marcas en EE. UU.${scale('food', 'es')}`, meta: 'Product Owner, E-commerce (vía consultora) · 2024–2025', text: 'Más de 200 elementos de backlog en 43 sprints; páginas 35% más rápidas y cero defectos críticos al lanzar.' },
        { title: `Retailer de autopartes de EE. UU. (operación México)${scale('autoParts', 'es')}`, meta: 'Business Systems Analyst, ERP y catálogo · 2023–2024', text: 'Implementación de Microsoft Dynamics ERP para México y catálogo electrónico con búsqueda por VIN con 99.5% de precisión de datos.' },
        { title: `Portafolio e-commerce de 5 marcas${scale('portfolio', 'es')}`, meta: 'E-commerce Manager / Product Lead · 2018–2023', text: 'Portafolio de 5 marcas con más de 10 M USD anuales: 20% de crecimiento anual, 15% más conversión y ROAS promedio de 3.2x.' },
        { title: `E-commerce de joyería de plata${scale('jewellery', 'es')}`, meta: 'SEO Analyst · 2024', text: '+40% de tráfico orgánico, top 5 en Google para 72 términos y más de 150 errores de rastreo e indexación resueltos.' },
        { title: `Despacho de abogados en EE. UU. (15 sitios)${scale('lawFirm', 'es')}`, meta: 'Digital Growth Strategist y Technical Product Lead · 2026', text: 'SEO, CRO y producto en un portafolio de 15 sitios, y lanzamiento de una plataforma de negociación impulsada por IA.' },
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
      text: 'Cada página está construida como construyo para mis clientes: medible, multilingüe y lista para buscadores y asistentes de IA.',
      items: [
        'Next.js y Payload CMS en un servidor propio con Docker, despliegues ensayados sobre una copia de la base de datos y respaldos automáticos.',
        'Español, inglés y francés con URLs localizadas y hreflang en cada página.',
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
        { q: '¿Quién es Youssef El Karmi?', a: 'Youssef El Karmi es Senior Product Owner y consultor de SEO, e-commerce e IA con más de 12 años de experiencia. Vive en Ciudad de México y ha trabajado con un retailer global de belleza, un grupo global de alimentos y un retailer de autopartes de EE. UU., entre otros.' },
        { q: '¿A qué se dedica?', a: 'Dirige producto y análisis de sistemas (backlog, requisitos, integraciones con ERP, CRM y POS), gestiona e-commerce y programas de lealtad, y hace SEO técnico y GEO para que las marcas aparezcan en Google y en asistentes de IA.' },
        { q: '¿Trabaja con clientes fuera de México?', a: 'Sí. Trabaja en remoto con equipos de otros países, por ejemplo con un despacho de abogados en Estados Unidos, y habla español, inglés, francés y árabe.' },
        { q: '¿Puede ser nuestro Product Owner?', a: 'Sí, por contrato de largo plazo, contrato corto o por proyecto. Se encarga del backlog, las historias de usuario, la coordinación con negocio y tecnología y la validación de lo que se entrega.' },
        { q: '¿En qué industrias ha trabajado?', a: 'Retail de belleza, alimentos y consumo, autopartes, un portafolio e-commerce de 5 marcas (más de 10 M USD al año), joyería, hotelería (más de 100 hoteles), software de ciberseguridad y un despacho de abogados en EE. UU., además de más de 30 clientes como consultor SEO independiente.' },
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
    brandsTitle: "Industries I've worked in",
    brands: ['Beauty retail', 'Fashion', 'Food & consumer goods', 'Auto parts', 'Multi-brand e-commerce', 'Graduation photography', 'Jewellery', 'Hospitality', 'Cybersecurity', 'Legal tech'],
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
        { title: `Global beauty retailer (Mexico)${scale('beauty', 'en')}`, meta: 'Product Owner, Loyalty & CRM · 2025–2026', text: 'Loyalty programme: a 5-channel Braze integration on Salesforce Marketing Cloud and Commerce Cloud, plus a BigQuery data lake unifying POS, online orders, CRM and app data.' },
        { title: `Global food group · 2 US brands${scale('food', 'en')}`, meta: 'E-commerce Product Owner (via a consultancy) · 2024–2025', text: '200+ backlog items across 43 sprints; 35% faster pages and zero critical defects at launch.' },
        { title: `US auto parts retailer (Mexico operations)${scale('autoParts', 'en')}`, meta: 'Business Systems Analyst, ERP & Catalog · 2023–2024', text: 'Microsoft Dynamics ERP rollout for Mexico and an in-store electronic catalogue with VIN lookup at 99.5% data accuracy.' },
        { title: `5-brand e-commerce portfolio${scale('portfolio', 'en')}`, meta: 'E-commerce Manager / Product Lead · 2018–2023', text: 'A 5-brand portfolio with $10M+ a year: 20% YoY revenue growth, a 15% conversion lift and 3.2x average ROAS.' },
        { title: `Silver jewellery e-commerce${scale('jewellery', 'en')}`, meta: 'SEO Analyst · 2024', text: '+40% organic traffic, top-5 Google rankings for 72 terms and 150+ crawl and indexation issues fixed.' },
        { title: `US law firm (15 sites)${scale('lawFirm', 'en')}`, meta: 'Digital Growth Strategist & Technical Product Lead · 2026', text: 'SEO, CRO and product across a 15-site portfolio, and the launch of an AI-powered negotiation platform.' },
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
      text: 'Every page is built the way I build for clients: measurable, multilingual and ready for search engines and AI assistants.',
      items: [
        'Next.js and Payload CMS on my own server with Docker, deploys rehearsed on a copy of the database and automatic backups.',
        'Spanish, English and French with localised URLs and hreflang on every page.',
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
        { q: 'Who is Youssef El Karmi?', a: "Youssef El Karmi is a Senior Product Owner and SEO, e-commerce and AI consultant with 12+ years of experience. He lives in Mexico City and has worked with a global beauty retailer, a global food group and a US auto parts retailer, among others." },
        { q: 'What does he do?', a: 'He leads product and systems analysis (backlog, requirements, ERP, CRM and POS integrations), runs e-commerce and loyalty programmes, and does technical SEO and GEO so brands show up on Google and in AI assistants.' },
        { q: 'Does he work with clients outside Mexico?', a: 'Yes. He works remotely with teams in other countries, for example with a law firm in the United States, and speaks Spanish, English, French and Arabic.' },
        { q: 'Can he be our Product Owner?', a: 'Yes, on a long-term contract, a short-term contract or per project. He owns the backlog, user stories, coordination between business and engineering, and validation of what ships.' },
        { q: 'Which industries has he worked in?', a: "Beauty retail, food and consumer goods, auto parts, a 5-brand e-commerce portfolio ($10M+ a year), jewellery, hospitality (100+ hotels), cybersecurity software and a US law firm, plus 30+ clients as an independent SEO consultant." },
        { q: 'Does he offer optimisation for ChatGPT, Perplexity and Google AI Overviews?', a: 'Yes. His GEO service combines technical SEO, direct answers, structured data and a consistent brand identity so AI assistants understand and cite your site.' },
        { q: 'Does he build websites too?', a: 'Yes. He builds fast sites with Next.js and Payload CMS, like this one, as well as AI automations, data dashboards and internal tools.' },
        { q: 'What is his official website?', a: 'His only official website is youssefelkarmi.tech. The domain youssefelkarmi.com no longer belongs to him.' },
        { q: 'How do I hire him?', a: 'Write through the contact page, to contact@youssefelkarmi.tech, or on LinkedIn. He replies within one or two business days with a proposed next step.' },
      ],
    },
  },
  fr: {
    availability: 'Disponible en mission longue, courte ou au projet',
    location: 'Mexico · À distance',
    focus: ['Retail et beauté', 'Alimentation et grande consommation', 'Pièces automobiles', 'Bijoux personnalisés', 'Hôtellerie', 'Legal tech'],
    brandsTitle: 'Marques et équipes avec lesquelles j’ai travaillé',
    brands: ['Distribution beauté', 'Mode', 'Agroalimentaire', 'Pièces auto', 'E-commerce multimarque', 'Photographie de remise de diplômes', 'Bijouterie', 'Hôtellerie', 'Cybersécurité', 'Legal tech'],
    stats: [
      { num: '12+', label: 'ans en produit, e-commerce et SEO' },
      { num: '10 M$+', label: 'de chiffre d’affaires digital annuel géré (5 marques)' },
      { num: '30+', label: 'clients comme consultant SEO indépendant' },
      { num: '4', label: 'langues : espagnol, anglais, français et arabe' },
    ],
    toolbox: {
      kicker: 'Boîte à outils',
      title: 'Agnostique des outils, obsédé par les résultats',
      text: 'Je choisis l’outil dont le problème a besoin. Voici ceux que j’utilise au quotidien sur de vrais projets.',
      groups: [
        { title: 'Produit et analyse', items: ['Backlog et roadmap', 'MoSCoW / RICE', 'BRD et SDD', 'User stories', 'Recette (UAT)', 'Scrum / Kanban / SAFe', 'Jira', 'Confluence'] },
        { title: 'SEO et recherche IA', items: ['SEO technique', 'Core Web Vitals', 'Schema JSON-LD', 'hreflang', 'Migrations', 'GEO / AEO', 'AI Overviews', 'Semrush'] },
        { title: 'E-commerce et CRM', items: ['Salesforce Commerce Cloud', 'Shopify', 'Adobe Commerce', 'WooCommerce', 'Braze', 'Salesforce Marketing Cloud', 'CRO', 'Tests A/B'] },
        { title: 'Systèmes et données', items: ['Microsoft Dynamics ERP', 'NetSuite', 'Workday', 'Caisse (POS)', 'API REST', 'SQL', 'BigQuery', 'GA4', 'Looker Studio'] },
        { title: 'IA et développement', items: ['Claude et API Anthropic', 'Automatisation IA', 'Agents vocaux', 'Next.js', 'Payload CMS', 'Docker'] },
      ],
    },
    work: {
      kicker: 'Réalisations',
      title: 'Des résultats pour de vraies marques',
      text: 'Produit, e-commerce, systèmes et SEO dans le retail, la grande consommation, les pièces auto, la bijouterie et la legal tech.',
      cta: 'Voir tout le parcours',
      cards: [
        { title: `Distributeur mondial de beauté (Mexique)${scale('beauty', 'fr')}`, meta: 'Product Owner, Fidélité et CRM · 2025–2026', text: 'Programme de fidélité : intégration Braze sur 5 canaux avec Salesforce Marketing Cloud et Commerce Cloud, et un data lake BigQuery qui réunit caisse, commandes en ligne, CRM et application.' },
        { title: `Groupe alimentaire mondial · 2 marques aux États-Unis${scale('food', 'fr')}`, meta: 'Product Owner e-commerce (via un cabinet de conseil) · 2024–2025', text: 'Plus de 200 éléments de backlog sur 43 sprints ; des pages 35 % plus rapides et zéro défaut critique au lancement.' },
        { title: `Distributeur américain de pièces auto (activité Mexique)${scale('autoParts', 'fr')}`, meta: 'Business Systems Analyst, ERP et catalogue · 2023–2024', text: 'Déploiement de Microsoft Dynamics ERP pour le Mexique et catalogue électronique en magasin avec recherche par VIN et 99,5 % de précision des données.' },
        { title: `Portefeuille e-commerce de 5 marques${scale('portfolio', 'fr')}`, meta: 'E-commerce Manager / Product Lead · 2018–2023', text: 'Un portefeuille de 5 marques de plus de 10 M USD par an : +20 % de chiffre d’affaires annuel, +15 % de conversion et un ROAS moyen de 3,2x.' },
        { title: `E-commerce de bijoux en argent${scale('jewellery', 'fr')}`, meta: 'SEO Analyst · 2024', text: '+40 % de trafic organique, top 5 sur Google pour 72 termes et plus de 150 erreurs d’exploration et d’indexation corrigées.' },
        { title: `Cabinet d’avocats aux États-Unis (15 sites)${scale('lawFirm', 'fr')}`, meta: 'Digital Growth Strategist et Technical Product Lead · 2026', text: 'SEO, CRO et produit sur un portefeuille de 15 sites, et lancement d’une plateforme de négociation propulsée par l’IA.' },
      ],
    },
    process: {
      kicker: 'Ma méthode',
      title: 'Un processus clair, de l’idée à l’impact',
      text: 'Pas de boîte noire : vous savez toujours ce qui se passe, ce qui vient ensuite et pourquoi.',
      steps: [
        { title: 'Découvrir et aligner', text: 'Objectifs, utilisateurs, données et contraintes. Les questions produit d’abord : ce qui compte maintenant et ce qui peut attendre.' },
        { title: 'Prioriser', text: 'Roadmap et backlog ordonnés par valeur métier et par risque, avec des indicateurs de succès partagés.' },
        { title: 'Spécifier', text: 'BRD, SDD et user stories avec critères d’acceptation que le métier, la technique et la QA lisent de la même façon.' },
        { title: 'Construire et itérer', text: 'Des sprints avec démos pour garder la main. SEO technique et performance dans chaque story, pas à la fin.' },
        { title: 'Lancer et mesurer', text: 'Recette sur des scénarios réels, lancements progressifs et tableaux de bord avec les indicateurs qui font bouger l’activité.' },
        { title: 'Améliorer et passer à l’échelle', text: 'Suivi, optimisation continue et documentation qui reste à votre équipe.' },
      ],
    },
    models: { kicker: 'Modes de collaboration', title: 'Choisissez votre niveau d’accompagnement', text: 'D’un conseil ponctuel à plusieurs mois dans votre équipe comme Product Owner.' },
    site: {
      kicker: 'Sous le capot',
      title: 'Ce site est aussi mon CV technique',
      text: 'Chaque page est construite comme je le fais pour mes clients : mesurable, multilingue et prête pour les moteurs de recherche et les assistants IA.',
      items: [
        'Next.js et Payload CMS sur mon propre serveur avec Docker, déploiements testés sur une copie de la base de données et sauvegardes automatiques.',
        'Espagnol, anglais et français avec des URL localisées et hreflang sur chaque page.',
        'Données structurées JSON-LD sur tout le site : Person, Service, FAQPage, BreadcrumbList et articles.',
        'GEO : llms.txt, réponses directes en haut de chaque page et robots IA autorisés.',
        'Un sitemap avec IndexNow, pour que les moteurs soient informés des changements immédiatement.',
        'Core Web Vitals pensés dès la conception : une seule police, images optimisées et peu de JavaScript.',
      ],
      cta: 'Vous voulez ce niveau de soin pour votre projet ?',
    },
    faq: {
      kicker: 'FAQ',
      title: 'Questions sur moi et mon travail',
      text: 'Des réponses directes sur qui je suis, ce que je fais et comment travailler ensemble.',
      items: [
        { q: 'Qui est Youssef El Karmi ?', a: "Youssef El Karmi est Senior Product Owner et consultant en SEO, e-commerce et IA, avec plus de 12 ans d’expérience. Il vit à Mexico et a travaillé notamment avec un distributeur mondial de beauté, un groupe alimentaire mondial et un distributeur américain de pièces auto." },
        { q: 'Que fait-il ?', a: 'Il pilote le produit et l’analyse des systèmes (backlog, exigences, intégrations ERP, CRM et caisse), gère des boutiques en ligne et des programmes de fidélité, et fait du SEO technique et du GEO pour que les marques apparaissent sur Google et dans les assistants IA.' },
        { q: 'Travaille-t-il avec des clients hors du Mexique ?', a: 'Oui. Il travaille à distance avec des équipes d’autres pays, par exemple un cabinet d’avocats aux États-Unis, et parle espagnol, anglais, français et arabe.' },
        { q: 'Peut-il être notre Product Owner ?', a: 'Oui, en mission longue, en mission courte ou au projet. Il prend en charge le backlog, les user stories, la coordination entre le métier et la technique, et la validation de ce qui est livré.' },
        { q: 'Dans quels secteurs a-t-il travaillé ?', a: "Distribution de produits de beauté, agroalimentaire, pièces auto, un portefeuille e-commerce de 5 marques (plus de 10 M USD par an), bijouterie, hôtellerie (plus de 100 hôtels), logiciels de cybersécurité et un cabinet d’avocats aux États-Unis, ainsi que plus de 30 clients comme consultant SEO indépendant." },
        { q: 'Propose-t-il l’optimisation pour ChatGPT, Perplexity et Google AI Overviews ?', a: 'Oui. Son service GEO combine SEO technique, réponses directes, données structurées et une identité de marque cohérente pour que les assistants IA comprennent et citent votre site.' },
        { q: 'Crée-t-il aussi des sites web ?', a: 'Oui. Il crée des sites rapides avec Next.js et Payload CMS, comme celui-ci, ainsi que des automatisations IA, des tableaux de bord et des outils internes.' },
        { q: 'Quel est son site officiel ?', a: 'Son seul site officiel est youssefelkarmi.tech. Le domaine youssefelkarmi.com ne lui appartient plus.' },
        { q: 'Comment travailler avec lui ?', a: 'Écrivez-lui via la page de contact, à contact@youssefelkarmi.tech ou sur LinkedIn. Il répond sous un à deux jours ouvrés avec une proposition de prochaine étape.' },
      ],
    },
  },
}
