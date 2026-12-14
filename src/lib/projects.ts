import type { Locale } from './i18n'

/** Real sites and programmes Youssef has worked on, shown on the matching blog category hub. */
export type Project = { name: string; url?: string; role: Record<Locale, string>; note: Record<Locale, string> }

export const PROJECTS_BY_CATEGORY: Record<string, Project[]> = {
  ecommerce: [
    {
      name: 'Sephora México · Maxxim',
      url: 'https://www.sephora.com.mx',
      role: { es: 'Product Owner, Lealtad y CRM', en: 'Product Owner, Loyalty & CRM', fr: 'Product Owner, Fidélité et CRM' },
      note: {
        es: 'Programa de lealtad Maxxim: Braze en 5 canales y data lake en BigQuery.',
        en: 'Maxxim loyalty programme: 5-channel Braze integration and a BigQuery data lake.', fr: 'Programme de fidélité Maxxim : Braze sur 5 canaux et data lake BigQuery.',
      },
    },
    {
      name: 'Oikos · Happy Family Organics (Danone)',
      url: 'https://www.oikos.com',
      role: { es: 'Product Owner, E-commerce (Baufest)', en: 'Product Owner, E-commerce (Baufest)', fr: 'Product Owner, E-commerce (Baufest)' },
      note: {
        es: 'oikos.com y happyfamilyorganics.com: páginas 35% más rápidas y cero defectos críticos al lanzar.',
        en: 'oikos.com and happyfamilyorganics.com: 35% faster pages and zero critical defects at launch.', fr: 'oikos.com et happyfamilyorganics.com : pages 35 % plus rapides et zéro défaut critique au lancement.',
      },
    },
    {
      name: "O'Reilly Auto Parts",
      url: 'https://www.oreillyautoparts.com',
      role: { es: 'Business Systems Analyst, ERP y catálogo', en: 'Business Systems Analyst, ERP & Catalog', fr: 'Business Systems Analyst, ERP et catalogue' },
      note: {
        es: 'Microsoft Dynamics ERP y catálogo electrónico con búsqueda por VIN (99.5% de precisión de datos).',
        en: 'Microsoft Dynamics ERP and a VIN-based electronic catalog (99.5% data accuracy).', fr: 'Microsoft Dynamics ERP et catalogue électronique avec recherche par VIN (99,5 % de précision des données).',
      },
    },
    {
      name: 'Balfour & Co.',
      role: { es: 'E-commerce Manager / Product Lead', en: 'E-commerce Manager / Product Lead', fr: 'E-commerce Manager / Product Lead' },
      note: {
        es: 'Portafolio de 5 marcas con más de 10 M USD anuales: +20% de ingresos anuales y +15% de conversión.',
        en: '5-brand portfolio with $10M+ a year: +20% YoY revenue and a 15% conversion lift.', fr: 'Portefeuille de 5 marques de plus de 10 M USD par an : +20 % de chiffre d’affaires annuel et +15 % de conversion.',
      },
    },
    {
      name: "Molly's Custom Silver",
      url: 'https://www.mollycustomsilver.com',
      role: { es: 'SEO Analyst', en: 'SEO Analyst', fr: 'SEO Analyst' },
      note: {
        es: '+40% de tráfico orgánico y top 5 en Google para 72 términos.',
        en: '+40% organic traffic and top-5 Google rankings for 72 terms.', fr: '+40 % de trafic organique et top 5 sur Google pour 72 termes.',
      },
    },
    {
      name: 'WeGut',
      url: 'https://wegut.mx',
      role: { es: 'Proyecto de e-commerce', en: 'E-commerce project', fr: 'Projet e-commerce' },
      note: { es: 'Tienda en línea en México.', en: 'Online store in Mexico.', fr: 'Boutique en ligne au Mexique.' },
    },
    {
      name: 'X2B Shoes',
      url: 'https://x2bshoes.com',
      role: { es: 'Proyecto de e-commerce', en: 'E-commerce project', fr: 'Projet e-commerce' },
      note: { es: 'Tienda en línea de calzado.', en: 'Online footwear store.', fr: 'Boutique en ligne de chaussures.' },
    },
  ],
}
