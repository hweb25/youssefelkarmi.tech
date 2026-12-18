import type { Payload } from 'payload'

import { richText } from './richtext'

/* eslint-disable @typescript-eslint/no-explicit-any */

/**
 * About page, rewritten as a personal story in chronological order (owner's request:
 * talk about him, not sell services). Facts only from the CV already on the site.
 * Applied once: only when the intro is still the original text, so later edits made
 * in the admin are never overwritten.
 */
const OLD_INTRO = {
  es: 'Soy Youssef El Karmi, Senior Product Owner y estratega SEO en Ciudad de México.',
  en: "I'm Youssef El Karmi, a Senior Product Owner and SEO strategist based in Mexico City.",
}

const ABOUT = {
  es: {
    intro:
      'Soy Youssef El Karmi. Vivo en Ciudad de México y llevo más de 12 años entre el producto digital, el comercio electrónico y la búsqueda, con marcas de retail, consumo y servicios.',
    mission: 'Que lo que se construye llegue a producción, funcione y se pueda medir.',
    story: [
      '## Mi recorrido',
      'Empecé en operaciones web y SEO, cuando posicionar un sitio era sobre todo un trabajo técnico. De ahí pasé al comercio electrónico y desde entonces nunca he dejado de combinar las dos cosas: lo que se construye y cómo se encuentra.',
      'Entre 2018 y 2023 fui E-commerce Manager a cargo de un portafolio de cinco marcas con más de 10 M USD en ingresos digitales al año. Fueron años de aprender a crecer con orden: 20% de crecimiento anual, 15% más conversión y un ROAS promedio de 3.2x.',
      "Después me sumé a un retailer de autopartes de EE. UU. como Business Systems Analyst, en la implementación de Microsoft Dynamics ERP para México y de un catálogo electrónico con búsqueda por VIN. Ahí entendí cuánto depende la experiencia del cliente de los datos: el catálogo llegó a 99.5% de precisión.",
      "En 2024 trabajé como SEO Analyst para un e-commerce de joyería de plata, con +40% de tráfico orgánico y el top 5 de Google en 72 términos, y, a través de una consultora de software, fui Product Owner de e-commerce para dos marcas de un grupo global de alimentos en EE. UU.: más de 200 elementos de backlog en 43 sprints, páginas 35% más rápidas y cero defectos críticos al lanzar.",
      'En un retailer global de belleza en México llevé como Product Owner el programa de lealtad: Braze en cinco canales y un data lake en BigQuery que une tienda, pedidos en línea, CRM y app. Hoy, en remoto con un despacho de abogados en Estados Unidos, dirijo el crecimiento digital y el producto de un portafolio de 15 sitios, incluido el lanzamiento de una plataforma de negociación con IA.',
      'En el camino también he acompañado a más de 30 empresas como consultor SEO independiente.',
      '## Lo que me importa',
      'Me gusta estar donde se cruzan el negocio, la tecnología y la búsqueda. Un backlog bien priorizado, una integración que no se rompe y una página que Google y los asistentes de IA entienden son, para mí, parte de la misma conversación.',
      'Trabajo cerca de los equipos: escribo las historias de usuario, pruebo antes de lanzar y mido después. Lo que no llega a producción no cuenta.',
      '## Formación e idiomas',
      'Ingeniero de software en TI y redes (SUPTMI). Certificaciones de Anthropic (Claude 101), Google Analytics Advanced, Sitecore, Semrush y Atlassian ITSM. Hablo español, inglés y francés; el árabe es mi lengua materna.',
    ],
  },
  en: {
    intro:
      "I'm Youssef El Karmi. I live in Mexico City and have spent more than 12 years between digital product, e-commerce and search, with retail, consumer and services brands.",
    mission: 'Make sure what gets built reaches production, works and can be measured.',
    story: [
      '## My path',
      'I started in web operations and SEO, back when ranking a site was mostly technical work. From there I moved into e-commerce, and I have combined the two ever since: what gets built and how people find it.',
      'From 2018 to 2023 I was E-commerce Manager, running a portfolio of five brands with more than $10M a year in digital revenue. Those years taught me to grow with discipline: 20% annual growth, a 15% conversion lift and a 3.2x average ROAS.',
      "Next I joined a US auto parts retailer as a Business Systems Analyst on the Microsoft Dynamics ERP rollout for Mexico and an electronic parts catalogue with VIN lookup. That is where I learned how much the customer experience depends on data: the catalogue reached 99.5% accuracy.",
      "In 2024 I worked as SEO Analyst for a silver jewellery e-commerce, with +40% organic traffic and top-5 Google rankings for 72 terms, and through a software consultancy I was E-commerce Product Owner for two US brands of a global food group: 200+ backlog items over 43 sprints, 35% faster pages and zero critical defects at launch.",
      "At a global beauty retailer in Mexico I was Product Owner for the loyalty programme: Braze across five channels and a BigQuery data lake joining stores, online orders, CRM and the app. Today, remotely with a law firm in the United States, I lead digital growth and product for a 15-site portfolio, including the launch of an AI-powered negotiation platform.",
      'Along the way I have also worked with 30+ companies as an independent SEO consultant.',
      '## What I care about',
      'I like being where business, technology and search meet. A well-prioritised backlog, an integration that does not break and a page that Google and AI assistants understand are, to me, part of the same conversation.',
      'I work close to the teams: I write the user stories, test before launch and measure afterwards. What never reaches production does not count.',
      '## Education and languages',
      'Software Engineer in IT and Networking (SUPTMI). Certifications from Anthropic (Claude 101), Google Analytics Advanced, Sitecore, Semrush and Atlassian ITSM. I speak Spanish, English and French; Arabic is my native language.',
    ],
  },
  fr: {
    intro:
      'Je suis Youssef El Karmi. Je vis à Mexico et je travaille depuis plus de 12 ans entre le produit digital, l’e-commerce et la recherche, avec des marques du retail, de la grande consommation et des services.',
    mission: 'Faire en sorte que ce qui est construit arrive en production, fonctionne et se mesure.',
    story: [
      '## Mon parcours',
      'J’ai commencé dans les opérations web et le SEO, à l’époque où bien positionner un site était surtout un travail technique. Je suis ensuite passé à l’e-commerce et, depuis, je n’ai jamais cessé de combiner les deux : ce que l’on construit et la façon dont on le trouve.',
      'De 2018 à 2023, j’ai été E-commerce Manager, responsable d’un portefeuille de cinq marques réalisant plus de 10 M USD de chiffre d’affaires digital par an. Ces années m’ont appris à croître avec méthode : 20 % de croissance annuelle, +15 % de conversion et un ROAS moyen de 3,2x.',
      "J’ai ensuite rejoint un distributeur américain de pièces auto comme Business Systems Analyst, sur le déploiement de Microsoft Dynamics ERP pour le Mexique et d’un catalogue électronique avec recherche par VIN. J’y ai compris à quel point l’expérience client dépend des données : le catalogue a atteint 99,5 % de précision.",
      "En 2024, j’ai été SEO Analyst pour un e-commerce de bijoux en argent, avec +40 % de trafic organique et le top 5 sur Google pour 72 termes, et, via un cabinet de conseil en logiciel, Product Owner e-commerce pour deux marques américaines d’un groupe alimentaire mondial : plus de 200 éléments de backlog sur 43 sprints, des pages 35 % plus rapides et zéro défaut critique au lancement.",
      'Chez un distributeur mondial de beauté au Mexique, j’ai été Product Owner du programme de fidélité : Braze sur cinq canaux et un data lake BigQuery qui réunit magasins, commandes en ligne, CRM et application. Aujourd’hui, à distance avec un cabinet d’avocats aux États-Unis, je pilote la croissance digitale et le produit d’un portefeuille de 15 sites, dont le lancement d’une plateforme de négociation propulsée par l’IA.',
      'En parallèle, j’ai accompagné plus de 30 entreprises comme consultant SEO indépendant.',
      '## Ce qui compte pour moi',
      'J’aime être là où se croisent le métier, la technologie et la recherche. Un backlog bien priorisé, une intégration qui ne casse pas et une page que Google et les assistants IA comprennent font, pour moi, partie de la même conversation.',
      'Je travaille au plus près des équipes : j’écris les user stories, je teste avant le lancement et je mesure ensuite. Ce qui n’arrive pas en production ne compte pas.',
      '## Formation et langues',
      'Ingénieur logiciel en informatique et réseaux (SUPTMI). Certifications Anthropic (Claude 101), Google Analytics Advanced, Sitecore, Semrush et Atlassian ITSM. Je parle espagnol, anglais et français ; l’arabe est ma langue maternelle.',
    ],
  },
} as const

/** French About page: written once, while the French story is still empty. */
/** `extra` carries fields the French write must include to pass validation (e.g. required localised skill groups). */
export async function frenchAboutStory(payload: Payload, extra: Record<string, unknown> = {}): Promise<void> {
  const read = (locale: 'es' | 'en' | 'fr') => payload.findGlobal({ slug: 'about-page', locale, fallbackLocale: false, depth: 0 }) as Promise<any>
  const [cur, es, en] = await Promise.all([read('fr'), read('es'), read('en')])
  // Empty French fields can come back filled from another language, so compare instead of checking for content.
  const same = (a: unknown, b: unknown) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null)
  const storyDone = cur?.story?.root?.children?.length && !same(cur.story, es?.story) && !same(cur.story, en?.story)
  const introDone = cur?.intro && cur.intro !== es?.intro && cur.intro !== en?.intro
  if (storyDone && introDone) return
  const a = ABOUT.fr
  await payload.updateGlobal({ slug: 'about-page', locale: 'fr', data: { ...extra, title: 'À propos', intro: a.intro, mission: a.mission, story: richText([...a.story]) } as any })
  payload.logger.info('Seed: About page story written (fr)')
}

export async function refreshAboutStory(payload: Payload): Promise<void> {
  for (const locale of ['es', 'en'] as const) {
    const cur: any = await payload.findGlobal({ slug: 'about-page', locale, fallbackLocale: false, depth: 0 })
    if (typeof cur?.intro !== 'string' || !cur.intro.startsWith(OLD_INTRO[locale])) continue
    const a = ABOUT[locale]
    await payload.updateGlobal({ slug: 'about-page', locale, data: { intro: a.intro, mission: a.mission, story: richText([...a.story]) } as any })
    payload.logger.info(`Seed: About page story rewritten (${locale})`)
  }
}
