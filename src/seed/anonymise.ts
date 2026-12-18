import type { Payload } from 'payload'

import PAIRS from './anonymise-pairs.json'

/* eslint-disable @typescript-eslint/no-explicit-any */

/**
 * The owner asked for employer and client names to be removed from the site, keeping only a
 * description of each (industry, region, size). The code no longer names them; this step rewrites
 * the content already stored in the database the same way, once: it only writes where an old
 * sentence is still there, so edits made later in the admin are left alone.
 */
const pairs = PAIRS as [string, string][]
const LOCALES = ['es', 'en', 'fr'] as const

const swap = (s: string) => pairs.reduce((out, [a, b]) => (out.includes(a) ? out.split(a).join(b) : out), s)

function clean(v: any): any {
  if (typeof v === 'string') return swap(v)
  if (Array.isArray(v)) return v.map(clean)
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, clean(x)]))
  return v
}

/** Top-level fields whose value changed. */
function changed(doc: any): Record<string, unknown> {
  const out: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(doc ?? {})) {
    if (['id', 'createdAt', 'updatedAt', 'globalType', '_status', 'company'].includes(k)) continue
    const next = clean(v)
    if (JSON.stringify(next) !== JSON.stringify(v)) out[k] = next
  }
  return out
}

/** Public description per experience entry, keyed by the internal company value. */
const EMPLOYER: Record<string, Record<(typeof LOCALES)[number], string>> = {
  'Farahi Law Firm, APC': { es: 'Despacho de abogados en EE. UU. (15 sitios)', en: 'US law firm (15 sites)', fr: 'Cabinet d’avocats aux États-Unis (15 sites)' },
  'Sephora México': { es: 'Retailer global de belleza', en: 'Global beauty retailer', fr: 'Distributeur mondial de produits de beauté' },
  "Molly's Custom Silver": { es: 'E-commerce de joyería de plata (4 sitios)', en: 'Silver jewellery e-commerce (4 sites)', fr: 'E-commerce de bijoux en argent (4 sites)' },
  'Baufest (cliente: Danone)': {
    es: 'Consultora de software · cliente: grupo global de alimentos',
    en: 'Software consultancy · client: global food group',
    fr: 'Cabinet de conseil en logiciel · client : groupe alimentaire mondial',
  },
  "O'Reilly Auto Parts": { es: 'Retailer de autopartes de EE. UU.', en: 'US auto parts retailer', fr: 'Distributeur américain de pièces auto' },
  'Balfour & Co.': {
    es: 'Portafolio e-commerce de 5 marcas (más de 10 M USD al año)',
    en: '5-brand e-commerce portfolio ($10M+ a year)',
    fr: 'Portefeuille e-commerce de 5 marques (plus de 10 M USD par an)',
  },
  'RIU Hotels & Resorts': { es: 'Cadena hotelera internacional (más de 100 hoteles)', en: 'International hotel chain (100+ hotels)', fr: 'Chaîne hôtelière internationale (plus de 100 hôtels)' },
  'Avira (Gen Digital)': { es: 'Empresa de software de ciberseguridad', en: 'Cybersecurity software company', fr: 'Éditeur de logiciels de cybersécurité' },
  Freelance: { es: 'Independiente · más de 30 clientes', en: 'Independent · 30+ clients', fr: 'Indépendant · plus de 30 clients' },
}

async function anonymiseGlobals(payload: Payload) {
  for (const slug of ['site-settings', 'navigation', 'home-page', 'about-page'] as const) {
    for (const locale of LOCALES) {
      const doc: any = await payload.findGlobal({ slug, locale, fallbackLocale: false, depth: 0 })
      const data = changed(doc)
      if (!Object.keys(data).length) continue
      await payload.updateGlobal({ slug, locale, data: data as any, depth: 0 })
      payload.logger.info(`Seed: company names removed from ${slug} (${locale})`)
    }
  }
}

async function anonymiseCollection(payload: Payload, collection: any, user: any) {
  const all = await payload.find({ collection, depth: 0, limit: 500, pagination: false, draft: true, overrideAccess: true } as any)
  let n = 0
  for (const { id } of all.docs as any[]) {
    for (const locale of LOCALES) {
      const doc: any = await payload
        .findByID({ collection, id, locale, fallbackLocale: false, depth: 0, draft: true, overrideAccess: true } as any)
        .catch(() => null)
      if (!doc) continue
      const data: any = changed(doc)
      if (collection === 'experience-items' && !doc.employer && EMPLOYER[doc.company]) data.employer = EMPLOYER[doc.company][locale]
      if (!Object.keys(data).length) continue
      if ('_status' in doc) data._status = doc._status
      try {
        await payload.update({ collection, id, locale, data, depth: 0, draft: false, overrideAccess: true, ...(user ? { user } : {}) } as any)
        n++
      } catch (err) {
        payload.logger.error({ err }, `Seed: removing company names from ${collection} ${id} (${locale}) failed`)
      }
    }
  }
  if (n) payload.logger.info(`Seed: company names removed from ${n} ${collection} record(s)`)
}

export async function anonymiseCompanies(payload: Payload): Promise<void> {
  const owner = await payload.find({ collection: 'users', where: { roles: { contains: 'owner' } }, limit: 1, depth: 0 })
  const user: any = owner.docs[0] ?? null
  if (user && !user.collection) user.collection = 'users'
  await anonymiseGlobals(payload)
  for (const c of ['experience-items', 'posts', 'pages', 'services', 'categories', 'case-studies', 'testimonials', 'media']) {
    try {
      await anonymiseCollection(payload, c, user)
    } catch (err) {
      payload.logger.error({ err }, `Seed: removing company names from ${c} failed`)
    }
  }
}
