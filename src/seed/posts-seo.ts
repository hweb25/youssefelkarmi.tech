/**
 * Search result title and description per article and language: keyword first, a concrete
 * promise, under ~60 and ~155 characters. Built around the queries Search Console shows
 * impressions for (omnichannel CRM, AI use cases, SEO Mexico, SEO consultant, migration…).
 */
type Pair = [title: string, description: string]
export const SEO_META: Record<string, { es: Pair; en: Pair; fr: Pair }> = {
  'crm-omnicanal-unificar-datos-de-clientes': {
    es: ['CRM omnicanal: cómo unificar datos de clientes en 5 pasos', 'Guía práctica de CRM omnicanal: une tienda, e-commerce, app y soporte en una vista única del cliente. Modelo de datos, integraciones y consentimiento.'],
    en: ['Omnichannel CRM: Unify Customer Data in 5 Steps', 'A practical omnichannel CRM plan: join POS, e-commerce, app and support data into one customer view. Data model, integrations, consent and KPIs.'],
    fr: ['CRM omnicanal : unifier vos données clients en 5 étapes', 'Plan concret de CRM omnicanal : réunissez caisse, e-commerce, application et service client dans une vue client unique. Modèle de données et intégrations.'],
  },
  'casos-de-uso-de-ia-para-negocios': {
    es: ['6 casos de uso de IA para negocios (con esfuerzo y riesgos)', 'Casos de uso de IA que una empresa puede lanzar este trimestre: soporte, contenido, análisis de datos y agentes de voz. Qué cuesta, qué arriesga y cómo medir.'],
    en: ['6 AI Use Cases for Business You Can Ship This Quarter', 'Practical AI business use cases: support, content, data analysis and voice agents, with the effort, risks and the one metric to pilot each one.'],
    fr: ['6 cas d’usage de l’IA en entreprise à lancer ce trimestre', 'Cas d’usage concrets de l’IA : service client, contenu, analyse de données et agents vocaux, avec l’effort, les risques et l’indicateur à suivre.'],
  },
  'que-es-geo-optimizacion-para-motores-de-ia': {
    es: ['Qué es GEO: cómo aparecer en ChatGPT y AI Overviews', 'GEO explicado sin humo: qué cambia frente al SEO y 4 acciones para que ChatGPT, Perplexity y los AI Overviews de Google citen tu marca.'],
    en: ['What Is GEO? How to Show Up in ChatGPT and AI Overviews', 'Generative engine optimization explained: what changes from SEO and 4 actions to get ChatGPT, Perplexity and Google AI Overviews to cite you.'],
    fr: ['Qu’est-ce que le GEO ? Apparaître dans ChatGPT et l’IA', 'Le GEO expliqué simplement : ce qui change par rapport au SEO et 4 actions pour être cité par ChatGPT, Perplexity et les AI Overviews.'],
  },
  'seo-en-mexico-guia-para-empresas': {
    es: ['SEO en México: guía 2027 para posicionar tu empresa', 'Cómo posicionar una empresa en Google México: bases técnicas, palabras clave en español mexicano, SEO local y visibilidad en IA. Paso a paso.'],
    en: ['SEO in Mexico: A 2027 Guide to Ranking Your Business', 'How to rank a business in Mexico: technical foundations, Mexican Spanish keywords, local SEO and AI visibility, in the order that works.'],
    fr: ['SEO au Mexique : guide 2027 pour positionner votre entreprise', 'Positionner une entreprise sur Google au Mexique : bases techniques, mots-clés en espagnol mexicain, SEO local et visibilité dans l’IA.'],
  },
  'como-elegir-consultor-seo-en-mexico': {
    es: ['Contratar consultoría SEO: qué preguntar antes de firmar', 'Antes de contratar un servicio de consultoría SEO: qué debe incluir, de qué depende el precio, las preguntas clave y 5 señales de alerta. Con checklist.'],
    en: ['Hiring an SEO Consultant: Questions to Ask First', 'Hiring an SEO consultant in Mexico? What a good service includes, what drives the price, the questions to ask and the red flags to avoid.'],
    fr: ['Engager un consultant SEO : les questions à poser', 'Avant d’engager un consultant SEO au Mexique : ce que doit inclure le service, ce qui fait le prix, les questions à poser et les signaux d’alerte.'],
  },
  'seo-local-mexico-google-maps': {
    es: ['SEO local en México: aparece en Google Maps en 6 pasos', 'Cómo salir en Google Maps en CDMX, Guadalajara y Monterrey: perfil de empresa, reseñas, páginas por sucursal y datos estructurados.'],
    en: ['Local SEO in Mexico: Rank on Google Maps in 6 Steps', 'Show up on Google Maps in Mexico City, Guadalajara and Monterrey: Business Profile, reviews, location pages and LocalBusiness schema.'],
    fr: ['SEO local au Mexique : apparaître sur Google Maps', 'Apparaître sur Google Maps à Mexico, Guadalajara et Monterrey : fiche d’établissement, avis, pages par agence et données structurées.'],
  },
  'migrar-tienda-online-sin-perder-trafico-seo': {
    es: ['Migrar tu e-commerce sin perder SEO: checklist completa', 'Checklist para migrar una tienda en línea sin perder tráfico de Google: inventario de URLs, redirecciones 301, pruebas y 8 semanas de monitoreo.'],
    en: ['Ecommerce Migration Without Losing SEO: Full Checklist', 'Re-platform your online store without losing Google traffic: URL inventory, 301 redirect map, staging tests and 8 weeks of monitoring.'],
    fr: ['Migrer son e-commerce sans perdre le SEO : la checklist', 'Changer de plateforme sans perdre le trafic Google : inventaire des URL, redirections 301, tests en préproduction et 8 semaines de suivi.'],
  },
  'datos-estructurados-schema-para-ecommerce': {
    es: ['Datos estructurados para e-commerce: 5 schemas clave', 'Qué schema implementar primero en una tienda en línea: Product, Breadcrumb, LocalBusiness, FAQ y Organization, y cómo validarlos.'],
    en: ['Structured Data for Ecommerce: The 5 Schemas That Matter', 'Which schema an online store should ship first: Product, Breadcrumb, LocalBusiness, FAQ and Organization, plus how to validate each release.'],
    fr: ['Données structurées e-commerce : les 5 schémas clés', 'Quels schémas mettre en place en premier sur une boutique : Product, Breadcrumb, LocalBusiness, FAQ et Organization, et comment les valider.'],
  },
  'velocidad-tienda-online-core-web-vitals': {
    es: ['Velocidad de tu tienda en línea: arregla Core Web Vitals', 'Qué corregir primero para que tu e-commerce cargue rápido: LCP, INP y CLS en fichas de producto y categorías, ordenado por impacto.'],
    en: ['Online Store Speed: What to Fix First in Core Web Vitals', 'The performance fixes with the most impact on conversion and SEO: LCP, INP and CLS on product and category pages, ordered by effort.'],
    fr: ['Vitesse de boutique en ligne : corriger les Core Web Vitals', 'Les corrections de performance les plus rentables : LCP, INP et CLS sur les fiches produit et les catégories, classées par effort.'],
  },
  'tablero-de-kpis-con-sql-e-ia': {
    es: ['Tablero de KPIs con SQL e IA, sin equipo de datos', 'Cómo pasar de hojas de cálculo sueltas a un tablero de KPIs confiable en 5 pasos con SQL, BigQuery o Looker Studio y ayuda de IA.'],
    en: ['Build a KPI Dashboard With SQL and AI (No Data Team)', 'Go from scattered spreadsheets to a reliable KPI dashboard in 5 steps with SQL, BigQuery or Looker Studio and AI help for the queries.'],
    fr: ['Tableau de bord KPI avec SQL et IA, sans équipe data', 'Passer de tableurs éparpillés à un tableau de bord KPI fiable en 5 étapes, avec SQL, BigQuery ou Looker Studio et l’aide de l’IA.'],
  },
  'programa-de-lealtad-que-genera-recompra': {
    es: ['Programa de lealtad que sí genera recompra: 6 claves', 'Cómo diseñar un programa de lealtad en retail que haga volver al cliente: beneficios, datos unificados, mensajes y métricas de recompra.'],
    en: ['Loyalty Program Design That Drives Repeat Purchases', 'Design a retail loyalty programme that brings customers back: benefits people feel, unified data, triggered messages and repeat-rate metrics.'],
    fr: ['Programme de fidélité qui génère du réachat : 6 clés', 'Concevoir un programme de fidélité qui fait revenir les clients : avantages, données unifiées, messages déclenchés et mesure du réachat.'],
  },
  'como-escribir-un-brd-que-tu-equipo-si-use': {
    es: ['BRD: qué es, estructura y ejemplo de requisitos', 'Qué es un BRD y cómo escribirlo en 6 secciones: problema, alcance, requisitos que se pueden probar, reglas de negocio y paso al backlog. Con ejemplos reales.'],
    en: ['BRD: What It Is, Structure and Requirement Examples', 'What a business requirements document is and how to write one in 6 sections: problem, scope, testable requirements, business rules and the backlog link.'],
    fr: ['BRD : définition, structure et exemples d’exigences', 'Qu’est-ce qu’un BRD et comment le rédiger en 6 sections : problème, périmètre, exigences testables, règles métier et lien avec le backlog. Avec exemples.'],
  },
  'priorizar-backlog-moscow-vs-rice': {
    es: ['MoSCoW vs RICE: cuál usar para priorizar (con plantilla)', 'MoSCoW para fechas fijas, RICE para comparar ideas: cómo calcular cada uno, cómo combinarlos y una plantilla para explicar cada decisión del backlog.'],
    en: ['MoSCoW vs RICE: Prioritize Your Backlog Without Fights', 'When to use MoSCoW, when RICE, and how to combine them so every backlog decision can be explained to the business. Simple template included.'],
    fr: ['MoSCoW ou RICE : lequel choisir pour prioriser (modèle)', 'MoSCoW pour une date fixe, RICE pour comparer des idées : comment les calculer, les combiner et un modèle pour justifier chaque décision du backlog.'],
  },
  'ia-en-ecommerce-de-punta-a-punta': {
    es: ['IA en e-commerce: 5 etapas donde sí aporta valor', 'Dónde aplicar inteligencia artificial en una tienda en línea: contenido, búsqueda, pronóstico de demanda, segmentos y mensajes. Por dónde empezar.'],
    en: ['AI in Ecommerce: 5 Stages Where It Really Pays Off', 'Where AI adds real value in an online store: content, search, demand forecasting, predictive segments and messaging, and where to start.'],
    fr: ['IA et e-commerce : 5 étapes où elle rapporte vraiment', 'Où l’IA apporte une vraie valeur dans une boutique en ligne : contenu, recherche, prévision, segments et messages, et par où commencer.'],
  },
  'auditoria-seo-tecnica-checklist': {
    es: ['Auditoría SEO técnica: checklist de 12 puntos', 'Checklist de auditoría SEO técnica: rastreo, indexación, canonicals, Core Web Vitals, schema y migraciones, con cómo priorizar lo que encuentres.'],
    en: ['Technical SEO Audit Checklist: 12 Points to Check First', 'A 12-point technical SEO audit: crawling, indexation, canonicals, Core Web Vitals, schema and migrations, plus how to prioritise the fixes.'],
    fr: ['Audit SEO technique : la checklist en 12 points', 'Checklist d’audit SEO technique : exploration, indexation, canonicals, Core Web Vitals, schémas et migrations, et comment prioriser.'],
  },
  'integrar-erp-con-tienda-en-linea': {
    es: ['Integrar ERP con tu tienda en línea sin errores de stock', 'Cómo conectar ERP, e-commerce y punto de venta: quién es dueño de cada dato, flujos, identificador de producto y validación con SQL.'],
    en: ['ERP Ecommerce Integration Without Stock Errors', 'Connect your ERP, online store and POS: data ownership, flows and frequency, a stable product ID and SQL validation before launch.'],
    fr: ['Intégrer ERP et boutique en ligne sans erreurs de stock', 'Relier ERP, e-commerce et caisse : responsabilité des données, flux, identifiant produit stable et validation SQL avant le lancement.'],
  },
}

/**
 * Titles this file used before. A stored SEO title equal to one of these was written by the seed,
 * not by the owner in the admin, so ensureSeoMeta may replace it with the current one.
 */
export const SEO_META_PREVIOUS: string[] = [
  'Consultor SEO en México: cómo elegirlo y qué preguntar',
  'How to Choose an SEO Consultant in Mexico (Checklist)',
  'Choisir un consultant SEO au Mexique : la checklist',
  'Cómo escribir un BRD que tu equipo sí use (estructura)',
  'How to Write a BRD Your Team Will Actually Use',
  'Rédiger un BRD que votre équipe utilisera vraiment',
  'MoSCoW vs RICE: cómo priorizar el backlog sin pleitos',
  'MoSCoW ou RICE : prioriser le backlog sans conflit',
]
