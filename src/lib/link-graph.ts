import type { Locale } from '@/lib/i18n'

type L = Record<Locale, string>
type Source = { url: string; title: L }

/**
 * Official references per blog category, shown under "Sources" on articles that have none of their own.
 * Only primary sources (official docs, standards bodies, the platforms themselves); every URL checked to answer 200.
 */
export const CATEGORY_SOURCES: Record<string, Source[]> = {
  'seo-geo': [
    { url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide', title: { es: 'Google Search Central: guía de introducción al SEO', en: 'Google Search Central: SEO Starter Guide', fr: 'Google Search Central : guide de démarrage SEO' } },
    { url: 'https://developers.google.com/search/docs/appearance/ai-features', title: { es: 'Google: funciones de IA en la Búsqueda y tu sitio web', en: 'Google: AI features and your website', fr: 'Google : fonctionnalités d’IA et votre site web' } },
  ],
  ecommerce: [
    { url: 'https://developers.google.com/search/docs/specialty/ecommerce', title: { es: 'Google Search Central: SEO para e-commerce', en: 'Google Search Central: e-commerce SEO', fr: 'Google Search Central : SEO e-commerce' } },
    { url: 'https://schema.org/Product', title: { es: 'Schema.org: tipo Product', en: 'Schema.org: Product type', fr: 'Schema.org : type Product' } },
  ],
  'crm-lealtad': [
    { url: 'https://www.salesforce.com/crm/what-is-crm/', title: { es: 'Salesforce: qué es un CRM', en: 'Salesforce: what is CRM', fr: 'Salesforce : qu’est-ce qu’un CRM' } },
    { url: 'https://www.hubspot.com/products/crm/what-is', title: { es: 'HubSpot: qué es un CRM', en: 'HubSpot: what is a CRM', fr: 'HubSpot : qu’est-ce qu’un CRM' } },
  ],
  'product-management': [
    { url: 'https://scrumguides.org/scrum-guide.html', title: { es: 'La Guía de Scrum (Schwaber y Sutherland)', en: 'The Scrum Guide (Schwaber and Sutherland)', fr: 'Le Guide Scrum (Schwaber et Sutherland)' } },
    { url: 'https://www.svpg.com/', title: { es: 'Silicon Valley Product Group (Marty Cagan)', en: 'Silicon Valley Product Group (Marty Cagan)', fr: 'Silicon Valley Product Group (Marty Cagan)' } },
  ],
  'experiencia-profesional': [
    { url: 'https://scrumguides.org/scrum-guide.html', title: { es: 'La Guía de Scrum (Schwaber y Sutherland)', en: 'The Scrum Guide (Schwaber and Sutherland)', fr: 'Le Guide Scrum (Schwaber et Sutherland)' } },
    { url: 'https://www.atlassian.com/agile/product-management', title: { es: 'Atlassian: gestión de producto ágil', en: 'Atlassian: agile product management', fr: 'Atlassian : gestion de produit agile' } },
  ],
  'automatizacion-ia': [
    { url: 'https://www.anthropic.com/research/building-effective-agents', title: { es: 'Anthropic: cómo construir agentes efectivos', en: 'Anthropic: Building effective agents', fr: 'Anthropic : construire des agents efficaces' } },
    { url: 'https://docs.n8n.io/', title: { es: 'Documentación oficial de n8n', en: 'n8n official documentation', fr: 'Documentation officielle de n8n' } },
  ],
  'marketing-automation-ia': [
    { url: 'https://support.google.com/analytics/answer/10089681', title: { es: 'Ayuda de Google Analytics 4', en: 'Google Analytics 4 Help', fr: 'Aide Google Analytics 4' } },
    { url: 'https://mailchimp.com/marketing-glossary/marketing-automation/', title: { es: 'Mailchimp: qué es la automatización de marketing', en: 'Mailchimp: what is marketing automation', fr: 'Mailchimp : qu’est-ce que l’automatisation marketing' } },
  ],
  'ia-para-negocios': [
    { url: 'https://oecd.ai/en/ai-principles', title: { es: 'OCDE: Principios de IA', en: 'OECD AI Principles', fr: 'OCDE : Principes sur l’IA' } },
    { url: 'https://www.nist.gov/itl/ai-risk-management-framework', title: { es: 'NIST: marco de gestión de riesgos de IA', en: 'NIST AI Risk Management Framework', fr: 'NIST : cadre de gestion des risques de l’IA' } },
  ],
  viajes: [
    { url: 'https://www.trenmaya.gob.mx/', title: { es: 'Tren Maya: sitio oficial', en: 'Tren Maya: official site', fr: 'Tren Maya : site officiel' } },
    { url: 'https://caribemexicano.travel/', title: { es: 'Caribe Mexicano: sitio oficial de turismo', en: 'Mexican Caribbean: official tourism site', fr: 'Caraïbes mexicaines : site officiel du tourisme' } },
  ],
  'quintana-roo': [
    { url: 'https://caribemexicano.travel/', title: { es: 'Caribe Mexicano: sitio oficial de turismo', en: 'Mexican Caribbean: official tourism site', fr: 'Caraïbes mexicaines : site officiel du tourisme' } },
    { url: 'https://www.trenmaya.gob.mx/', title: { es: 'Tren Maya: sitio oficial', en: 'Tren Maya: official site', fr: 'Tren Maya : site officiel' } },
  ],
  'meetups-merida': [
    { url: 'https://www.meetup.com/merida-wordpress-meetup/', title: { es: 'Meetup WordPress Mérida en Meetup.com', en: 'Mérida WordPress Meetup on Meetup.com', fr: 'Meetup WordPress Mérida sur Meetup.com' } },
    { url: 'https://learn.wordpress.org/', title: { es: 'Learn WordPress: cursos oficiales', en: 'Learn WordPress: official courses', fr: 'Learn WordPress : cours officiels' } },
  ],
}

/** Official references for articles whose facts come from a specific platform; shown instead of the category ones. */
export const POST_SOURCES: Record<string, Source[]> = {
  'que-es-geo-optimizacion-para-motores-de-ia': [
    { url: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide', title: { es: 'Google: guía de optimización para la búsqueda con IA (en inglés)', en: 'Google: optimizing for generative AI search', fr: 'Google : optimiser pour la recherche avec IA (en anglais)' } },
    { url: 'https://platform.openai.com/docs/bots', title: { es: 'OpenAI: bots y robots.txt (en inglés)', en: 'OpenAI: crawlers and robots.txt', fr: 'OpenAI : robots et robots.txt (en anglais)' } },
    { url: 'https://docs.perplexity.ai/guides/bots', title: { es: 'Perplexity: bots y robots.txt (en inglés)', en: 'Perplexity: crawlers', fr: 'Perplexity : robots (en anglais)' } },
  ],
  'automatizar-whatsapp-business-con-ia': [
    { url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing', title: { es: 'Meta: precios de la plataforma de WhatsApp Business (en inglés)', en: 'Meta: pricing on the WhatsApp Business Platform', fr: 'Meta : tarifs de la plateforme WhatsApp Business (en anglais)' } },
    { url: 'https://whatsappbusiness.com/policy/', title: { es: 'Política de mensajes de WhatsApp Business (en inglés)', en: 'WhatsApp Business Messaging Policy', fr: 'Politique de messagerie WhatsApp Business (en anglais)' } },
  ],
  'n8n-que-es-y-para-que-sirve': [
    { url: 'https://docs.n8n.io/choose-how-to-use-n8n', title: { es: 'n8n: nube o servidor propio (en inglés)', en: 'n8n: choose how to use n8n', fr: 'n8n : cloud ou auto-hébergé (en anglais)' } },
    { url: 'https://docs.n8n.io/n8n-community-license/community-license/license-faq', title: { es: 'n8n: preguntas sobre la licencia (en inglés)', en: 'n8n: licence FAQ', fr: 'n8n : questions sur la licence (en anglais)' } },
  ],
}

/** Neighbouring topics: each category page links to these, so categories link to each other by meaning. */
export const RELATED_CATEGORIES: Record<string, string[]> = {
  'seo-geo': ['ecommerce', 'marketing-automation-ia', 'ia-para-negocios'],
  ecommerce: ['seo-geo', 'crm-lealtad', 'automatizacion-ia'],
  'crm-lealtad': ['ecommerce', 'marketing-automation-ia', 'automatizacion-ia'],
  'product-management': ['experiencia-profesional', 'ia-para-negocios', 'ecommerce'],
  'experiencia-profesional': ['product-management', 'ecommerce', 'seo-geo'],
  'automatizacion-ia': ['ia-para-negocios', 'marketing-automation-ia', 'crm-lealtad'],
  'marketing-automation-ia': ['automatizacion-ia', 'crm-lealtad', 'seo-geo'],
  'ia-para-negocios': ['automatizacion-ia', 'product-management', 'seo-geo'],
  viajes: ['quintana-roo', 'meetups-merida', 'ia-para-negocios'],
  'quintana-roo': ['viajes', 'meetups-merida', 'ecommerce'],
  'meetups-merida': ['ecommerce', 'seo-geo', 'viajes'],
}

const STOP = new Set('de la el en y a los las del para con por que un una tu su como qué cómo the and of to in for with your how what is on des le les du et pour avec votre comment est une au aux sin vs lo mi'.split(' '))
const words = (s: string) => new Set(s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !STOP.has(w)))

/** The most related article by shared title words (ties go to the first in `pool`), never one in `skip`. */
export function closestPost<T extends { id: number | string; title?: string | null }>(post: T, pool: T[], skip: (number | string)[] = []): T | undefined {
  const mine = words(post.title ?? '')
  let best: T | undefined
  let score = -1
  for (const p of pool) {
    if (p.id === post.id || skip.includes(p.id)) continue
    let s = 0
    for (const w of words(p.title ?? '')) if (mine.has(w)) s++
    if (s > score) {
      score = s
      best = p
    }
  }
  return best
}
