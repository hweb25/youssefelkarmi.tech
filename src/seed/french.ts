import type { Payload } from 'payload'

import { frenchAboutStory } from './about'
import { LEGAL } from './legal'
import { richText } from './richtext'

/* eslint-disable @typescript-eslint/no-explicit-any */

/**
 * French version of the content that lives in the CMS (globals and collections).
 * The English text in the database is mapped string by string to French, so array rows keep
 * their ids and every non-text field stays as it is. Only runs while the French text is empty,
 * so edits made later in the admin are never overwritten.
 */
const FR: Record<string, string> = {
  // site settings
  'Product, e-commerce, SEO and AI for business': 'Produit, e-commerce, SEO et IA pour les entreprises',
  "Youssef El Karmi is a Senior Product Owner and SEO strategist with 12+ years of experience in e-commerce, enterprise systems (ERP, CRM, POS) and organic search, including optimization for AI answer engines (GEO). He has worked with a global beauty retailer, a global food group and a US auto parts retailer. He is based in Mexico City and works with companies on long-term contracts, short-term contracts or per project.":
    "Youssef El Karmi est Senior Product Owner et stratège SEO, avec plus de 12 ans d’expérience en e-commerce, en systèmes d’entreprise (ERP, CRM, caisse) et en référencement naturel, y compris l’optimisation pour les moteurs de réponse IA (GEO). Il a travaillé avec un distributeur mondial de beauté, un groupe alimentaire mondial et un distributeur américain de pièces auto. Il est basé à Mexico et travaille avec les entreprises en mission longue, en mission courte ou au projet.",
  'Senior Product Owner and SEO, e-commerce & AI consultant': 'Senior Product Owner et consultant SEO, e-commerce et IA',

  // navigation
  About: 'À propos',
  Experience: 'Parcours',
  Blog: 'Blog',
  Services: 'Services',
  Shop: 'Boutique',
  Contact: 'Contact',
  Site: 'Site',
  Topics: 'Thèmes',
  Legal: 'Mentions légales',
  'Product Management': 'Product Management',
  'E-commerce': 'E-commerce',
  'SEO & GEO': 'SEO et GEO',
  'AI for business': 'IA pour les entreprises',
  'CRM & loyalty': 'CRM et fidélisation',
  'Strategy, discovery, PRDs and roadmaps for product teams.': 'Stratégie, discovery, PRD et roadmaps pour les équipes produit.',
  'Growth, conversion and operations for online stores.': 'Croissance, conversion et opérations pour les boutiques en ligne.',
  'Ranking on Google and in AI answer engines.': 'Être visible sur Google et dans les moteurs de réponse IA.',
  'Practical AI use cases to sell and operate better.': 'Des cas d’usage concrets de l’IA pour mieux vendre et mieux opérer.',
  'Retention, CRM and loyalty programs that drive repeat purchases.': 'Rétention, CRM et programmes de fidélité qui font revenir les clients.',
  'Privacy Notice': 'Politique de confidentialité',
  'Terms of Use': 'Conditions d’utilisation',
  'Cookie Policy': 'Politique de cookies',
  'Refund Policy': 'Politique de remboursement',

  // home page
  'Youssef El Karmi: Product Owner, SEO and e-commerce in Mexico City': 'Youssef El Karmi : Product Owner, SEO et e-commerce à Mexico',
  "12+ years turning digital products, online stores and SEO into measurable results for a global beauty retailer, a global food group and a US auto parts retailer. I work on long-term contracts, short-term contracts or per project.":
    "Plus de 12 ans à transformer produits digitaux, boutiques en ligne et SEO en résultats mesurables pour un distributeur mondial de beauté, un groupe alimentaire mondial et un distributeur américain de pièces auto. Je travaille en mission longue, en mission courte ou au projet.",
  'Read the blog': 'Lire le blog',
  'Work with me': 'Travailler avec moi',

  // about page
  'About me': 'À propos',
  'Make sure what gets built reaches production, works and can be measured.': 'Faire en sorte que ce qui est construit arrive en production, fonctionne et se mesure.',
  'Long-term contract': 'Mission longue',
  'I join your team as Product Owner, systems analyst or SEO lead for months at a time.': 'Je rejoins votre équipe comme Product Owner, analyste systèmes ou responsable SEO pendant plusieurs mois.',
  'Short-term contract': 'Mission courte',
  'Focused support for a launch, a migration or an audit with a deadline.': 'Un accompagnement ciblé pour un lancement, une migration ou un audit avec une échéance.',
  'Per project': 'Au projet',
  'Fixed scope, clear deliverables and a price agreed up front.': 'Périmètre fermé, livrables clairs et prix convenu dès le départ.',
  'One-off consulting': 'Conseil ponctuel',
  'Sessions to review your product, your store or your visibility on Google and in AI.': 'Des sessions pour revoir votre produit, votre boutique ou votre visibilité sur Google et dans l’IA.',
  'Product & analysis': 'Produit et analyse',
  'Backlog, roadmap (MoSCoW, RICE), BRD, SDD, user stories, acceptance criteria, UAT, Scrum, Kanban, SAFe, Jira, Confluence':
    'Backlog, roadmap (MoSCoW, RICE), BRD, SDD, user stories, critères d’acceptation, recette (UAT), Scrum, Kanban, SAFe, Jira, Confluence',
  'SEO & AI search': 'SEO et recherche IA',
  'Technical SEO, Core Web Vitals, JSON-LD schema, hreflang, migrations, keyword research, GEO, AEO, Google AI Overviews, ChatGPT, Perplexity':
    'SEO technique, Core Web Vitals, schema JSON-LD, hreflang, migrations, recherche de mots-clés, GEO, AEO, Google AI Overviews, ChatGPT, Perplexity',
  'E-commerce & CRM': 'E-commerce et CRM',
  'Salesforce Commerce Cloud, Shopify, Adobe Commerce (Magento), WooCommerce, Braze, Salesforce Marketing Cloud, CRO, A/B testing':
    'Salesforce Commerce Cloud, Shopify, Adobe Commerce (Magento), WooCommerce, Braze, Salesforce Marketing Cloud, CRO, tests A/B',
  'Systems & data': 'Systèmes et données',
  'Microsoft Dynamics ERP, NetSuite, Workday, POS, REST APIs, JSON, XML, SQL, BigQuery, GA4, Search Console, Looker Studio':
    'Microsoft Dynamics ERP, NetSuite, Workday, caisse (POS), API REST, JSON, XML, SQL, BigQuery, GA4, Search Console, Looker Studio',
  AI: 'IA',
  'Claude & Anthropic API, AI workflow automation, voice AI agents, AI systems for business': 'Claude et API Anthropic, automatisation de workflows par IA, agents vocaux IA, systèmes d’IA pour les entreprises',

  // services collection
  'Product consulting': 'Conseil produit',
  'Product strategy, discovery, PRDs and roadmap prioritisation for teams that need to move with clarity.': 'Stratégie produit, discovery, PRD et priorisation de la roadmap pour les équipes qui doivent avancer avec clarté.',
  'Technical audits, content strategy and optimisation to show up on Google and in AI answers.': 'Audits techniques, stratégie de contenu et optimisation pour apparaître sur Google et dans les réponses IA.',
  'Conversion, retention and loyalty programs for online stores.': 'Conversion, rétention et programmes de fidélité pour les boutiques en ligne.',
  'Web & software': 'Web et logiciel',
  'Fast websites and digital products built with Next.js, Payload CMS and AI.': 'Sites rapides et produits digitaux construits avec Next.js, Payload CMS et l’IA.',

  // experience
  'Digital Growth Strategist & Technical Product Lead': 'Digital Growth Strategist et Technical Product Lead',
  'Remote (US)': 'À distance (États-Unis)',
  'SEO, CRO, content and product across a 15-site portfolio, reporting to leadership.': 'SEO, CRO, contenu et produit sur un portefeuille de 15 sites, avec reporting à la direction.',
  'Shipped an AI-powered provider negotiation platform.': 'Lancement d’une plateforme de négociation avec les prestataires propulsée par l’IA.',
  'Built a BDR CRM and KPI dashboard with SQL and REST APIs.': 'Création d’un CRM BDR et d’un tableau de bord KPI avec SQL et API REST.',
  'Technical audits, Core Web Vitals and backlink remediation on the flagship site.': 'Audits techniques, Core Web Vitals et nettoyage des backlinks sur le site principal.',
  'Product Owner, Loyalty & CRM': 'Product Owner, Fidélité et CRM',
  'Mexico City': 'Mexico',
  'Backlog, roadmap and integrations for the loyalty program with a squad of 5.': 'Backlog, roadmap et intégrations du programme de fidélité avec une squad de 5 personnes.',
  '5-channel Braze integration on Salesforce Marketing Cloud and Commerce Cloud.': 'Intégration Braze sur 5 canaux avec Salesforce Marketing Cloud et Commerce Cloud.',
  'BigQuery data lake unifying POS, online orders, CRM and app data.': 'Data lake BigQuery réunissant caisse, commandes en ligne, CRM et données de l’application.',
  'SEO Analyst': 'SEO Analyst',
  'SEO strategist for a silver jewellery e-commerce and 3 related sites.': 'Stratège SEO pour un e-commerce de bijoux en argent et 3 sites associés.',
  '+40% organic traffic and top-5 Google rankings for 72 terms.': '+40 % de trafic organique et top 5 sur Google pour 72 termes.',
  '150+ crawl and indexation issues fixed.': 'Plus de 150 erreurs d’exploration et d’indexation corrigées.',
  'Product, LocalBusiness and FAQ schema (~15% CTR lift).': 'Schema Product, LocalBusiness et FAQ (environ +15 % de CTR).',
  'Product Owner, E-commerce': 'Product Owner, E-commerce',
  Remote: 'À distance',
  'Discovery, specs and UAT for two US online stores of a global food group.': 'Discovery, spécifications et recette pour deux boutiques en ligne américaines d’un groupe alimentaire mondial.',
  '200+ backlog items prioritized across 43 sprints.': 'Plus de 200 éléments de backlog priorisés sur 43 sprints.',
  '35% faster pages and zero critical defects at launch.': 'Des pages 35 % plus rapides et zéro défaut critique au lancement.',
  'Technical SEO requirements built into every sprint.': 'Exigences de SEO technique intégrées à chaque sprint.',
  'Business Systems Analyst, ERP & Catalog': 'Business Systems Analyst, ERP et catalogue',
  'Lead analyst on the Microsoft Dynamics ERP rollout for Mexico.': 'Analyste principal du déploiement de Microsoft Dynamics ERP pour le Mexique.',
  'In-store electronic catalog with VIN lookup and 99.5% data accuracy.': 'Catalogue électronique en magasin avec recherche par VIN et 99,5 % de précision des données.',
  'POS–ERP–catalog integrations with REST APIs and SQL: 20% fewer manual errors.': 'Intégrations caisse–ERP–catalogue avec API REST et SQL : 20 % d’erreurs manuelles en moins.',
  'E-commerce Manager / Product Lead': 'E-commerce Manager / Product Lead',
  'E-commerce, order management and SEO/SEM for a 5-brand portfolio ($10M+ a year).': 'E-commerce, gestion des commandes et SEO/SEA pour un portefeuille de 5 marques (plus de 10 M USD par an).',
  '20% YoY revenue growth and a 15% conversion lift.': '+20 % de chiffre d’affaires annuel et +15 % de conversion.',
  '25% organic traffic growth; re-platforming with no lasting ranking loss.': '+25 % de trafic organique ; changement de plateforme sans perte durable de positions.',
  '3.2x average ROAS.': 'ROAS moyen de 3,2x.',
  'Web Producer (SEO & multilingual content)': 'Web Producer (SEO et contenu multilingue)',
  'Spanish, French and Arabic content with hreflang for 100+ hotels.': 'Contenu en espagnol, en français et en arabe avec hreflang pour plus de 100 hôtels.',
  '+15% organic traffic in peak booking periods.': '+15 % de trafic organique en haute saison de réservation.',
  'Team Leader, Web Operations': 'Team Leader, Web Operations',
  'Web operations and platform performance.': 'Opérations web et performance de la plateforme.',
  '99.9% uptime and +25% platform performance.': '99,9 % de disponibilité et +25 % de performance de la plateforme.',
  'Independent SEO consultant': 'Consultant SEO indépendant',
  Freelance: 'Freelance',
  'Audits, keywords, on-page, link building and Google Business Profile for 30+ clients.': 'Audits, mots-clés, on-page, netlinking et fiche d’établissement Google pour plus de 30 clients.',
  '+20% organic traffic and +35% lead-form completions on average.': '+20 % de trafic organique et +35 % de formulaires remplis en moyenne.',
}

/** Field names whose values are never translated (ids, slugs, links, dates, and fields shared by all languages such as company). */
const KEEP = new Set(['id', 'href', 'slug', 'url', 'email', 'contactEmail', 'year', 'issuer', 'name', 'network', 'startDate', 'endDate', 'order', 'company'])

/** Arrays that are localised as a whole (each language has its own rows): new rows, so no ids. */
const LOCALISED_ARRAYS = new Set(['values', 'highlights', 'deliverables'])

function translate(v: any, key = ''): any {
  if (Array.isArray(v) && LOCALISED_ARRAYS.has(key))
    return v.map((row) => (row && typeof row === 'object' ? translate(Object.fromEntries(Object.entries(row).filter(([k]) => k !== 'id'))) : translate(row, key)))
  if (typeof v === 'string') return KEEP.has(key) ? v : (FR[v] ?? v)
  if (Array.isArray(v)) return v.map((x) => translate(x, key))
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, translate(x, k)]))
  return v
}

const SKIP = new Set(['id', 'createdAt', 'updatedAt', 'globalType', '_status', 'story', 'meta', 'content'])
const data = (doc: any) => translate(Object.fromEntries(Object.entries(doc ?? {}).filter(([k]) => !SKIP.has(k))))

/** `marker` reads a localised text field; empty in French means the French version was never written. */
async function frenchGlobal(payload: Payload, slug: any, marker: (doc: any) => unknown) {
  const fr: any = await payload.findGlobal({ slug, locale: 'fr', fallbackLocale: false, depth: 0 })
  if (marker(fr)) return
  const en: any = await payload.findGlobal({ slug, locale: 'en', fallbackLocale: false, depth: 0 })
  if (!marker(en)) return
  // Keep French text that is already there (e.g. the About intro written above).
  const out = data(en)
  for (const [k, v] of Object.entries(fr ?? {})) if (typeof v === 'string' && v && k in out) out[k] = v
  await payload.updateGlobal({ slug, locale: 'fr', data: out, depth: 0 })
  payload.logger.info(`Seed: French ${slug}`)
}

async function frenchCollection(payload: Payload, collection: any, marker: string) {
  const en = await payload.find({ collection, locale: 'en', fallbackLocale: false, depth: 0, limit: 200, pagination: false })
  for (const doc of en.docs as any[]) {
    if (!doc[marker]) continue
    const fr: any = await payload.findByID({ collection, id: doc.id, locale: 'fr', fallbackLocale: false, depth: 0 })
    if (fr?.[marker]) continue
    try {
      await payload.update({ collection, id: doc.id, locale: 'fr', data: { ...data(doc), ...('_status' in doc ? { _status: doc._status } : {}) }, depth: 0 })
    } catch (err) {
      payload.logger.error({ err }, `Seed: French ${collection} ${doc.id} failed`)
    }
  }
  payload.logger.info(`Seed: French ${collection} checked`)
}

/** Legal pages in French (same structure as the Spanish and English texts). */
async function frenchLegal(payload: Payload) {
  for (const page of LEGAL) {
    const found = await payload.find({ collection: 'pages', where: { slug: { equals: page.slug } }, limit: 1, depth: 0 })
    const doc: any = found.docs[0]
    if (!doc) continue
    const fr: any = await payload.findByID({ collection: 'pages', id: doc.id, locale: 'fr', fallbackLocale: false, depth: 0 })
    if (fr?.title) continue
    const [title, body] = page.fr
    await payload.update({ collection: 'pages', id: doc.id, locale: 'fr', data: { title, content: richText(body) as any, _status: 'published' } as any })
    payload.logger.info(`Seed: French legal page ${page.slug}`)
  }
}

/** Each step runs on its own, so one validation error does not leave the rest of the site untranslated. */
export async function ensureFrench(payload: Payload): Promise<void> {
  const steps: [string, () => Promise<void>][] = [
    ['site-settings', () => frenchGlobal(payload, 'site-settings', (d) => d?.tagline)],
    ['navigation', () => frenchGlobal(payload, 'navigation', (d) => d?.header?.[0]?.label)],
    ['home-page', () => frenchGlobal(payload, 'home-page', (d) => d?.heroTitle)],
    // Intro, mission and story first, so the step below only adds the rest. Skill groups are required
    // and localised, so the first French write must already carry them.
    ['about story', async () => {
      const en: any = await payload.findGlobal({ slug: 'about-page', locale: 'en', fallbackLocale: false, depth: 0 })
      await frenchAboutStory(payload, en?.skills?.length ? { skills: translate(en.skills, 'skills') } : {})
    }],
    ['about-page', () => frenchGlobal(payload, 'about-page', (d) => d?.values?.[0]?.title)],
    ['categories', () => frenchCollection(payload, 'categories', 'title')],
    ['services', () => frenchCollection(payload, 'services', 'title')],
    ['experience-items', () => frenchCollection(payload, 'experience-items', 'role')],
    ['legal', () => frenchLegal(payload)],
  ]
  for (const [name, run] of steps) {
    try {
      await run()
    } catch (err) {
      payload.logger.error({ err }, `Seed: French ${name} failed`)
    }
  }
}
