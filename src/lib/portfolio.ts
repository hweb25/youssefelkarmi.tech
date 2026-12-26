import type { Locale } from './i18n'

type L = Record<Locale, string>

/**
 * Portfolio of sites the owner built, rebranded and optimised (owner's own list).
 * Business descriptions come from each site's public pages; Balfour results come from the owner's CV post.
 * Screenshots: public/portfolio/<key>.jpg, taken December 2026.
 */
export const SITES: { key: string; name: string; url: string; market: L; about: L; work: L[]; results?: L[]; stack?: string; post?: string }[] = [
  {
    key: 'balfour',
    name: 'Balfour',
    url: 'https://www.balfour.com',
    market: { es: 'Estados Unidos · Educación y regalos', en: 'United States · Education and gifts', fr: 'États-Unis · Éducation et cadeaux' },
    about: {
      es: 'Marca estadounidense fundada en 1913: anillos de graduación, anuarios, chamarras letterman y productos para la graduación, todos personalizados.',
      en: 'American brand founded in 1913: class rings, yearbooks, letterman jackets and graduation products, all personalised.',
      fr: 'Marque américaine fondée en 1913 : bagues de promotion, annuaires, vestes letterman et produits de remise de diplômes, tous personnalisés.',
    },
    work: [
      { es: 'E-commerce Manager y Product Lead (2018–2023)', en: 'E-commerce Manager and Product Lead (2018–2023)', fr: 'E-commerce Manager et Product Lead (2018–2023)' },
      { es: 'Sitio web, rebranding y SEO', en: 'Website, rebranding and SEO', fr: 'Site web, refonte de marque et SEO' },
      { es: 'Cambio de plataforma con mapa de redirecciones URL por URL', en: 'Platform migration with a URL-by-URL redirect map', fr: 'Migration de plateforme avec un plan de redirections URL par URL' },
    ],
    results: [
      { es: '+20% de ingresos al año', en: '+20% revenue a year', fr: '+20 % de revenus par an' },
      { es: '+15% de conversión', en: '+15% conversion', fr: '+15 % de conversion' },
      { es: 'ROAS promedio de 3.2x', en: '3.2x average ROAS', fr: 'ROAS moyen de 3,2x' },
    ],
    stack: 'Magento / Adobe Commerce · NetSuite · Contentful · Liquid Pixels',
    post: 'experiencia-ecommerce-manager-balfour',
  },
  {
    key: 'artcarved',
    name: 'ArtCarved',
    url: 'https://www.artcarved.com',
    market: { es: 'Estados Unidos · Joyería', en: 'United States · Jewellery', fr: 'États-Unis · Bijouterie' },
    about: {
      es: 'Tienda en línea de joyería personalizada: anillos de graduación, anillos para mamá, anillos militares y de compromiso, y joyería con piedra de nacimiento.',
      en: 'Online store for personalised jewellery: class rings, mother’s rings, military and promise rings, and birthstone jewellery.',
      fr: 'Boutique en ligne de bijoux personnalisés : bagues de promotion, bagues de mère, bagues militaires et de promesse, bijoux à pierre de naissance.',
    },
    work: [{ es: 'Sitio web, rebranding y SEO', en: 'Website, rebranding and SEO', fr: 'Site web, refonte de marque et SEO' }],
  },
  {
    key: 'wegut',
    name: 'WeGut',
    url: 'https://wegut.mx',
    market: { es: 'México · Nutrición', en: 'Mexico · Nutrition', fr: 'Mexique · Nutrition' },
    about: {
      es: 'Proteína en polvo mexicana sin lactosa, con enzimas digestivas y probióticos: Whey, Vegana, ISO y Femme, con envío a todo México.',
      en: 'Mexican lactose-free protein powder with digestive enzymes and probiotics: Whey, Vegan, ISO and Femme, shipping across Mexico.',
      fr: 'Protéine en poudre mexicaine sans lactose, avec enzymes digestives et probiotiques : Whey, Vegan, ISO et Femme, livrée dans tout le Mexique.',
    },
    work: [{ es: 'Sitio web, rebranding y SEO', en: 'Website, rebranding and SEO', fr: 'Site web, refonte de marque et SEO' }],
  },
  {
    key: 'x2b',
    name: 'X2B Shoes',
    url: 'https://x2bshoes.com',
    market: { es: 'Sitio en francés · Moda y calzado', en: 'French-language site · Fashion and footwear', fr: 'Site francophone · Mode et chaussures' },
    about: {
      es: 'Tienda de calzado de moda a precio accesible, con colecciones de temporada, entrega exprés y programa de franquicias.',
      en: 'Fashion footwear store at affordable prices, with seasonal collections, express delivery and a franchise programme.',
      fr: 'Boutique de chaussures mode à prix abordable, avec collections saisonnières, livraison express et programme de franchise.',
    },
    work: [{ es: 'Sitio web, rebranding y SEO', en: 'Website, rebranding and SEO', fr: 'Site web, refonte de marque et SEO' }],
  },
]
