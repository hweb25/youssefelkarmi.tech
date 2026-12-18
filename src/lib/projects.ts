import type { Locale } from './i18n'
import { type ScaleKey } from './scale'

/**
 * Programmes and sites Youssef has worked on, shown on the matching blog category hub.
 * Employers and clients are described, never named: industry, region and scale only.
 */
export type Project = { name: Record<Locale, string>; scale?: ScaleKey; role: Record<Locale, string>; note: Record<Locale, string> }

export const PROJECTS_BY_CATEGORY: Record<string, Project[]> = {
  ecommerce: [
    {
      scale: 'beauty',
      name: { es: 'Retailer global de belleza (México)', en: 'Global beauty retailer (Mexico)', fr: 'Distributeur mondial de beauté (Mexique)' },
      role: { es: 'Product Owner, Lealtad y CRM', en: 'Product Owner, Loyalty & CRM', fr: 'Product Owner, Fidélité et CRM' },
      note: {
        es: 'Programa de lealtad: Braze en 5 canales y data lake en BigQuery.',
        en: 'Loyalty programme: 5-channel Braze integration and a BigQuery data lake.',
        fr: 'Programme de fidélité : Braze sur 5 canaux et data lake BigQuery.',
      },
    },
    {
      scale: 'food',
      name: { es: 'Grupo global de alimentos · 2 marcas en EE. UU.', en: 'Global food group · 2 US brands', fr: 'Groupe alimentaire mondial · 2 marques aux États-Unis' },
      role: { es: 'Product Owner, E-commerce (vía consultora)', en: 'Product Owner, E-commerce (via a consultancy)', fr: 'Product Owner, E-commerce (via un cabinet de conseil)' },
      note: {
        es: 'Dos tiendas en línea: páginas 35% más rápidas y cero defectos críticos al lanzar.',
        en: 'Two online stores: 35% faster pages and zero critical defects at launch.',
        fr: 'Deux boutiques en ligne : pages 35 % plus rapides et zéro défaut critique au lancement.',
      },
    },
    {
      scale: 'autoParts',
      name: { es: 'Retailer de autopartes de EE. UU. (operación México)', en: 'US auto parts retailer (Mexico operations)', fr: 'Distributeur américain de pièces auto (activité Mexique)' },
      role: { es: 'Business Systems Analyst, ERP y catálogo', en: 'Business Systems Analyst, ERP & Catalog', fr: 'Business Systems Analyst, ERP et catalogue' },
      note: {
        es: 'Microsoft Dynamics ERP y catálogo electrónico con búsqueda por VIN (99.5% de precisión de datos).',
        en: 'Microsoft Dynamics ERP and a VIN-based electronic catalog (99.5% data accuracy).',
        fr: 'Microsoft Dynamics ERP et catalogue électronique avec recherche par VIN (99,5 % de précision des données).',
      },
    },
    {
      scale: 'portfolio',
      name: { es: 'Portafolio e-commerce de 5 marcas', en: '5-brand e-commerce portfolio', fr: 'Portefeuille e-commerce de 5 marques' },
      role: { es: 'E-commerce Manager / Product Lead', en: 'E-commerce Manager / Product Lead', fr: 'E-commerce Manager / Product Lead' },
      note: {
        es: 'Más de 10 M USD anuales: +20% de ingresos anuales y +15% de conversión.',
        en: '$10M+ a year: +20% YoY revenue and a 15% conversion lift.',
        fr: 'Plus de 10 M USD par an : +20 % de chiffre d’affaires annuel et +15 % de conversion.',
      },
    },
    {
      scale: 'jewellery',
      name: { es: 'E-commerce de joyería de plata', en: 'Silver jewellery e-commerce', fr: 'E-commerce de bijoux en argent' },
      role: { es: 'SEO Analyst', en: 'SEO Analyst', fr: 'SEO Analyst' },
      note: {
        es: '+40% de tráfico orgánico y top 5 en Google para 72 términos.',
        en: '+40% organic traffic and top-5 Google rankings for 72 terms.',
        fr: '+40 % de trafic organique et top 5 sur Google pour 72 termes.',
      },
    },
    {
      name: { es: 'Tienda en línea en México', en: 'Online store in Mexico', fr: 'Boutique en ligne au Mexique' },
      role: { es: 'Proyecto de e-commerce', en: 'E-commerce project', fr: 'Projet e-commerce' },
      note: { es: 'Tienda en línea de una marca mexicana.', en: 'Online store for a Mexican brand.', fr: 'Boutique en ligne d’une marque mexicaine.' },
    },
    {
      name: { es: 'Tienda en línea de calzado', en: 'Online footwear store', fr: 'Boutique en ligne de chaussures' },
      role: { es: 'Proyecto de e-commerce', en: 'E-commerce project', fr: 'Projet e-commerce' },
      note: { es: 'Tienda en línea de una marca de calzado.', en: 'Online store for a footwear brand.', fr: 'Boutique en ligne d’une marque de chaussures.' },
    },
  ],
}
