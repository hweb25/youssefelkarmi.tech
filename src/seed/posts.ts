import type { Payload } from 'payload'

import type { Locale } from '../lib/i18n'
import { BATCH_2026_12 } from './posts-2026-12'
import { NEW_ARTICLES } from './posts-new'
import { SEO_META, SEO_META_PREVIOUS } from './posts-seo'
import { FR_POSTS } from './posts.fr'
import { RICH_BODIES } from './rich'
import { hasBlocks, richText } from './richtext'
import { countWords } from '../collections/Posts'

/* eslint-disable @typescript-eslint/no-explicit-any */

/**
 * Starter articles (two per topic), written from Youssef's own CV facts.
 * Created once each, by slug: an article that already exists (published, draft or
 * edited in the admin) is never touched again, so editing or deleting one is safe.
 */
export type Lang = {
  title: string
  excerpt: string
  keyword: string
  body: string[]
  takeaways: string[]
  faq: [string, string][]
  /** Search result title (about 50–60 characters, keyword first) and description (140–155 characters). */
  seoTitle?: string
  seoDescription?: string
}
export type Article = { slug: string; category: string; date: string; es: Lang; en: Lang; fr?: Lang }

const BASE_ARTICLES: Article[] = [
  // ---------------------------------------------------------------- Product Management
  {
    slug: 'como-escribir-un-brd-que-tu-equipo-si-use',
    category: 'product-management',
    date: '2026-11-17T15:00:00.000Z',
    es: {
      title: 'Cómo escribir un BRD que tu equipo de desarrollo sí use',
      excerpt: 'Un documento de requisitos de negocio útil es corto, verificable y vive junto al backlog. Esta es la estructura que uso en proyectos de e-commerce y ERP.',
      keyword: 'cómo escribir un BRD',
      body: [
        'Un BRD (Business Requirements Document) no existe para archivarse. Existe para que negocio, diseño y desarrollo tomen las mismas decisiones sin repetir la misma reunión tres veces. En proyectos de e-commerce y de implementación de ERP he visto el mismo patrón: el BRD largo se aprueba y nadie lo vuelve a abrir; el BRD corto y verificable se consulta cada sprint.',
        '## 1. Empieza por el problema, no por la solución',
        'La primera sección debe responder tres preguntas en pocas líneas: qué problema de negocio resolvemos, para quién y cómo sabremos que funcionó. Si no puedes escribir la métrica de éxito, el proyecto todavía no está listo para requisitos.',
        '## 2. Alcance: lo que entra y lo que no',
        'Una lista explícita de "fuera de alcance" ahorra más discusiones que cualquier otra sección. Cuando trabajé como analista en la implementación de Microsoft Dynamics ERP, dejar por escrito qué integraciones quedaban para una segunda fase evitó semanas de cambios de último minuto.',
        '## 3. Requisitos que se puedan probar',
        'Cada requisito debe poder convertirse en un criterio de aceptación. "El catálogo debe ser rápido" no se puede probar; "la búsqueda por número VIN devuelve resultados en menos de dos segundos" sí. Numera los requisitos para poder enlazarlos desde las historias de usuario.',
        '## 4. Reglas de negocio y datos',
        'Las reglas (precios, impuestos, disponibilidad, permisos) y las fuentes de datos son donde más se equivocan los equipos. Una tabla sencilla con regla, ejemplo y sistema responsable vale más que tres páginas de texto.',
        '## 5. Del BRD al backlog',
        'El BRD describe el qué y el porqué; el backlog, el cómo y el cuándo. Yo enlazo cada épica del backlog a los requisitos que cubre y priorizo con MoSCoW o RICE. Así, cuando cambia una prioridad, sabemos qué requisito se mueve con ella.',
        '## 6. Mantenlo vivo',
        'Versiona el documento, registra quién aprobó cada cambio y revísalo al cerrar cada fase. Un BRD que refleja la realidad es la mejor herramienta de alineación que tiene un Product Owner.',
      ],
      takeaways: [
        'Define la métrica de éxito antes de escribir requisitos.',
        'Incluye una lista explícita de lo que queda fuera de alcance.',
        'Cada requisito debe poder convertirse en un criterio de aceptación.',
        'Enlaza las épicas del backlog con los requisitos que cubren.',
      ],
      faq: [
        ['¿Qué diferencia hay entre un BRD y un SDD?', 'El BRD describe qué necesita el negocio y por qué. El SDD (documento de diseño de software) describe cómo lo construirá el equipo técnico: arquitectura, integraciones y modelos de datos.'],
        ['¿Qué tan largo debe ser un BRD?', 'Lo suficiente para que cada requisito sea verificable. En la mayoría de los proyectos de e-commerce bastan entre 6 y 15 páginas; lo importante es que se consulte, no que sea extenso.'],
        ['¿Un equipo ágil necesita BRD?', 'Sí, en versión ligera. Sirve como fuente de verdad del alcance y de las reglas de negocio, mientras el backlog gestiona el detalle y el orden de entrega.'],
      ],
    },
    en: {
      title: 'How to write a BRD your development team will actually use',
      excerpt: 'A useful business requirements document is short, testable and lives next to the backlog. This is the structure I use on e-commerce and ERP projects.',
      keyword: 'how to write a BRD',
      body: [
        'A BRD (Business Requirements Document) is not meant to be filed away. It exists so that business, design and engineering make the same decisions without repeating the same meeting three times. On e-commerce and ERP projects I keep seeing the same pattern: the long BRD gets approved and never opened again; the short, testable one is checked every sprint.',
        '## 1. Start with the problem, not the solution',
        'The first section should answer three questions in a few lines: what business problem we are solving, for whom, and how we will know it worked. If you cannot write down the success metric, the project is not ready for requirements yet.',
        '## 2. Scope: what is in and what is out',
        'An explicit "out of scope" list saves more arguments than any other section. When I worked as an analyst on a Microsoft Dynamics ERP implementation, writing down which integrations were left for a second phase avoided weeks of last-minute changes.',
        '## 3. Requirements you can test',
        'Every requirement should turn into an acceptance criterion. "The catalogue must be fast" cannot be tested; "searching by VIN returns results in under two seconds" can. Number your requirements so user stories can link to them.',
        '## 4. Business rules and data',
        'Rules (pricing, taxes, availability, permissions) and data sources are where teams get things wrong most often. A simple table with rule, example and owning system is worth more than three pages of prose.',
        '## 5. From BRD to backlog',
        'The BRD describes the what and the why; the backlog, the how and the when. I link every backlog epic to the requirements it covers and prioritise with MoSCoW or RICE. When a priority changes, we know which requirement moves with it.',
        '## 6. Keep it alive',
        'Version the document, record who approved each change and review it at the end of every phase. A BRD that reflects reality is the best alignment tool a Product Owner has.',
      ],
      takeaways: [
        'Define the success metric before writing requirements.',
        'Include an explicit list of what is out of scope.',
        'Every requirement should become an acceptance criterion.',
        'Link backlog epics to the requirements they cover.',
      ],
      faq: [
        ['What is the difference between a BRD and an SDD?', 'The BRD describes what the business needs and why. The SDD (software design document) describes how the technical team will build it: architecture, integrations and data models.'],
        ['How long should a BRD be?', 'Long enough for every requirement to be testable. For most e-commerce projects 6 to 15 pages are enough; what matters is that people use it, not its length.'],
        ['Does an agile team need a BRD?', 'Yes, a lightweight one. It is the source of truth for scope and business rules, while the backlog handles detail and delivery order.'],
      ],
    },
  },
  {
    slug: 'priorizar-backlog-moscow-vs-rice',
    category: 'product-management',
    date: '2026-11-24T15:00:00.000Z',
    es: {
      title: 'MoSCoW vs RICE: cómo priorizar un backlog sin pelear con negocio',
      excerpt: 'Dos métodos de priorización, cuándo usar cada uno y cómo combinarlos para que las decisiones del backlog se puedan explicar.',
      keyword: 'priorizar backlog MoSCoW RICE',
      body: [
        'Priorizar es decidir qué no se hace todavía. El método importa menos que poder explicar la decisión a quien pidió la funcionalidad. En proyectos como las tiendas en línea de dos marcas de un grupo global de alimentos, donde priorizamos más de 200 elementos de backlog a lo largo de 43 sprints, esa transparencia fue lo que mantuvo la confianza del cliente.',
        '## MoSCoW: para fechas fijas',
        'MoSCoW clasifica cada elemento en Must, Should, Could y Won’t (por ahora). Funciona mejor cuando hay una fecha de lanzamiento que no se mueve: obliga a separar lo indispensable para salir de lo deseable. La regla que aplico es que los "Must" no deben superar el 60 % de la capacidad del equipo.',
        '## RICE: para comparar ideas distintas',
        'RICE puntúa con Reach (alcance), Impact (impacto), Confidence (confianza) y Effort (esfuerzo). Es útil cuando compites entre ideas muy distintas, por ejemplo una mejora de checkout contra una integración de CRM. La puntuación no decide por ti, pero hace visibles los supuestos.',
        '## Cómo los combino',
        'Uso MoSCoW para el alcance de cada lanzamiento y RICE para ordenar lo que queda dentro de "Should" y "Could". Así, negocio ve primero qué entra en la fecha y después por qué una idea va antes que otra.',
        '## Errores comunes',
        'Puntuar sin datos (la confianza siempre en 100 %), no revisar la prioridad cuando cambia el contexto y dejar fuera los requisitos técnicos. En cada sprint incluyo trabajo de SEO técnico y deuda técnica; si no se prioriza, nunca llega.',
        '## Una plantilla sencilla',
        'Una tabla con elemento, categoría MoSCoW, puntuación RICE, supuestos y fecha de revisión es suficiente. Compártela con negocio y revísala en cada refinamiento.',
      ],
      takeaways: [
        'MoSCoW sirve para fechas fijas; RICE, para comparar ideas distintas.',
        'Mantén los "Must" por debajo del 60 % de la capacidad.',
        'Escribe los supuestos detrás de cada puntuación.',
        'Reserva espacio para SEO técnico y deuda técnica en cada sprint.',
      ],
      faq: [
        ['¿Cuál es mejor, MoSCoW o RICE?', 'Ninguno es mejor en general. MoSCoW es más rápido y útil con fechas fijas; RICE es más analítico y útil para comparar iniciativas de distinto tipo. Combinarlos funciona bien.'],
        ['¿Cada cuánto se repriorizar el backlog?', 'Al menos en cada refinamiento y siempre que cambie un supuesto importante: una fecha, un presupuesto o un dato de uso.'],
        ['¿Quién decide la prioridad final?', 'El Product Owner, con la información de negocio, tecnología y usuarios. La clave es que la decisión se pueda explicar.'],
      ],
    },
    en: {
      title: 'MoSCoW vs RICE: how to prioritise a backlog without fighting the business',
      excerpt: 'Two prioritisation methods, when to use each and how to combine them so backlog decisions can be explained.',
      keyword: 'backlog prioritisation MoSCoW RICE',
      body: [
        'Prioritising means deciding what does not get done yet. The method matters less than being able to explain the decision to whoever asked for the feature. On projects like the online stores of two brands of a global food group, where we prioritised more than 200 backlog items across 43 sprints, that transparency is what kept the client’s trust.',
        '## MoSCoW: for fixed dates',
        'MoSCoW sorts each item into Must, Should, Could and Won’t (for now). It works best when there is a launch date that will not move: it forces you to separate what you need to ship from what would be nice. My rule is that "Musts" should not exceed 60% of the team’s capacity.',
        '## RICE: for comparing different ideas',
        'RICE scores Reach, Impact, Confidence and Effort. It is useful when very different ideas compete, such as a checkout improvement versus a CRM integration. The score does not decide for you, but it makes the assumptions visible.',
        '## How I combine them',
        'I use MoSCoW for the scope of each release and RICE to order what sits inside "Should" and "Could". The business sees first what makes the date and then why one idea comes before another.',
        '## Common mistakes',
        'Scoring without data (confidence always at 100%), not revisiting priority when the context changes, and leaving technical requirements out. In every sprint I include technical SEO and tech-debt work; if it is not prioritised, it never happens.',
        '## A simple template',
        'A table with item, MoSCoW category, RICE score, assumptions and review date is enough. Share it with the business and review it at every refinement.',
      ],
      takeaways: [
        'MoSCoW suits fixed dates; RICE suits comparing different ideas.',
        'Keep "Musts" under 60% of capacity.',
        'Write down the assumptions behind each score.',
        'Reserve room for technical SEO and tech debt every sprint.',
      ],
      faq: [
        ['Which is better, MoSCoW or RICE?', 'Neither is better in general. MoSCoW is faster and useful with fixed dates; RICE is more analytical and useful for comparing different kinds of initiatives. Combining them works well.'],
        ['How often should you reprioritise the backlog?', 'At least at every refinement, and whenever an important assumption changes: a date, a budget or usage data.'],
        ['Who makes the final priority call?', 'The Product Owner, using input from the business, engineering and users. The key is that the decision can be explained.'],
      ],
    },
  },
  // ---------------------------------------------------------------- E-commerce
  {
    slug: 'migrar-tienda-online-sin-perder-trafico-seo',
    category: 'ecommerce',
    date: '2026-11-19T15:00:00.000Z',
    es: {
      title: 'Cómo migrar tu tienda online sin perder tráfico de Google',
      excerpt: 'Una lista práctica para cambiar de plataforma de e-commerce protegiendo el posicionamiento: inventario de URLs, redirecciones, pruebas y monitoreo.',
      keyword: 'migrar tienda online sin perder SEO',
      body: [
        'Cambiar de plataforma (por ejemplo de Magento a Shopify o a Salesforce Commerce Cloud) es una de las decisiones más arriesgadas para el tráfico orgánico. Bien planeada, la caída es pequeña y temporal. En un portafolio de cinco marcas que gestioné, replataformamos sin pérdida duradera de posiciones; este es el proceso.',
        '## 1. Inventario de URLs antes de tocar nada',
        'Exporta todas las URLs que reciben tráfico o enlaces: rastreo completo, Search Console, analítica y herramientas de backlinks. Esa lista es tu contrato: cada URL debe tener un destino en la nueva tienda.',
        '## 2. Mapa de redirecciones 301',
        'Cada URL antigua redirige a su equivalente más cercano, no a la portada. Productos a productos, categorías a categorías. Evita cadenas de redirecciones y prueba el mapa completo antes del lanzamiento.',
        '## 3. Conserva lo que ya funciona',
        'Títulos, meta descripciones, contenido de categorías, datos estructurados y enlaces internos. Si la nueva plantilla elimina el texto de las categorías, perderás relevancia aunque las redirecciones estén perfectas.',
        '## 4. Un entorno de pruebas bloqueado para buscadores',
        'Revisa en staging el rendimiento (Core Web Vitals), la indexabilidad, los canonicals, el hreflang si tienes varios idiomas y el robots.txt. Bloquea el entorno de pruebas con contraseña, no solo con robots.txt.',
        '## 5. Día de lanzamiento',
        'Publica las redirecciones, envía los nuevos sitemaps en Search Console, revisa los errores de rastreo en las primeras horas y compara el tráfico por plantilla, no solo el total.',
        '## 6. Las siguientes ocho semanas',
        'Monitorea posiciones de las palabras clave principales, errores 404 y la cobertura del índice. Corrige rápido: la mayoría de las caídas duraderas vienen de redirecciones olvidadas o contenido eliminado.',
      ],
      takeaways: [
        'Haz un inventario completo de URLs antes de migrar.',
        'Redirige cada URL a su equivalente más cercano, nunca todo a la portada.',
        'Conserva textos, datos estructurados y enlaces internos.',
        'Monitorea al menos ocho semanas después del lanzamiento.',
      ],
      faq: [
        ['¿Es normal perder tráfico al migrar una tienda?', 'Una fluctuación de algunas semanas es habitual. Una caída duradera suele indicar redirecciones incompletas, contenido eliminado o problemas de indexación.'],
        ['¿Cuánto tiempo antes debo preparar la migración SEO?', 'Idealmente desde la definición del proyecto. El inventario de URLs y el mapa de redirecciones deben estar listos antes de las pruebas finales.'],
        ['¿Debo cambiar las URLs al migrar?', 'Solo si hay una buena razón. Mantener la misma estructura reduce el riesgo; si cambian, cada URL antigua necesita su redirección 301.'],
      ],
    },
    en: {
      title: 'How to migrate your online store without losing Google traffic',
      excerpt: 'A practical checklist for changing e-commerce platform while protecting rankings: URL inventory, redirects, testing and monitoring.',
      keyword: 'ecommerce migration without losing SEO',
      body: [
        'Changing platform (for example from Magento to Shopify or Salesforce Commerce Cloud) is one of the riskiest decisions for organic traffic. Planned well, the dip is small and temporary. Across a portfolio of five brands I managed, we replatformed with no lasting loss of rankings; this is the process.',
        '## 1. Inventory your URLs before touching anything',
        'Export every URL that receives traffic or links: a full crawl, Search Console, analytics and backlink tools. That list is your contract: every URL needs a destination in the new store.',
        '## 2. A 301 redirect map',
        'Each old URL redirects to its closest equivalent, not to the homepage. Products to products, categories to categories. Avoid redirect chains and test the full map before launch.',
        '## 3. Keep what already works',
        'Titles, meta descriptions, category copy, structured data and internal links. If the new template drops category text, you will lose relevance even with perfect redirects.',
        '## 4. A staging site blocked from search engines',
        'On staging, check performance (Core Web Vitals), indexability, canonicals, hreflang if you run several languages, and robots.txt. Protect staging with a password, not just robots.txt.',
        '## 5. Launch day',
        'Publish the redirects, submit the new sitemaps in Search Console, watch crawl errors in the first hours and compare traffic by template, not just the total.',
        '## 6. The next eight weeks',
        'Monitor rankings for your main keywords, 404 errors and index coverage. Fix things fast: most lasting drops come from forgotten redirects or deleted content.',
      ],
      takeaways: [
        'Build a complete URL inventory before migrating.',
        'Redirect each URL to its closest equivalent, never everything to the homepage.',
        'Keep copy, structured data and internal links.',
        'Monitor for at least eight weeks after launch.',
      ],
      faq: [
        ['Is it normal to lose traffic when migrating a store?', 'A few weeks of fluctuation is common. A lasting drop usually points to incomplete redirects, deleted content or indexing problems.'],
        ['How early should I prepare the SEO side of a migration?', 'Ideally from the start of the project. The URL inventory and redirect map should be ready before final testing.'],
        ['Should I change URLs when migrating?', 'Only with a good reason. Keeping the same structure reduces risk; if they change, every old URL needs a 301 redirect.'],
      ],
    },
  },
  {
    slug: 'velocidad-tienda-online-core-web-vitals',
    category: 'ecommerce',
    date: '2026-11-26T15:00:00.000Z',
    es: {
      title: 'Velocidad de una tienda online: qué mejorar primero en Core Web Vitals',
      excerpt: 'Las mejoras de rendimiento que más impacto tienen en conversión y SEO, ordenadas por esfuerzo, para equipos de e-commerce.',
      keyword: 'velocidad tienda online Core Web Vitals',
      body: [
        'Una tienda lenta pierde ventas antes de que el cliente vea el producto. En el lanzamiento de las tiendas en línea de dos marcas de un grupo global de alimentos, tratar el rendimiento como requisito de cada sprint y no como tarea final nos dejó páginas un 35 % más rápidas y cero defectos críticos al salir. Esto es lo que priorizo.',
        '## Mide en usuarios reales',
        'Las pruebas de laboratorio ayudan, pero Google evalúa datos de usuarios reales (CrUX). Revisa en Search Console qué plantillas fallan: casi siempre son la ficha de producto y el listado de categoría.',
        '## LCP: la imagen principal',
        'El Largest Contentful Paint suele ser la foto del producto o el banner. Sírvela en formato moderno (WebP o AVIF), con el tamaño correcto para cada pantalla y con prioridad de carga alta. No la cargues con JavaScript.',
        '## INP: menos JavaScript',
        'Los scripts de terceros (chat, reseñas, pixeles, pruebas A/B) son la causa más común de una interacción lenta. Haz un inventario, elimina lo que nadie usa y carga el resto después de la interacción inicial.',
        '## CLS: reserva el espacio',
        'Define ancho y alto de imágenes, reserva espacio para banners y evita insertar avisos encima del contenido. Un diseño que no salta también vende más.',
        '## Conviértelo en requisito',
        'Añade presupuestos de rendimiento a los criterios de aceptación: peso máximo de página, número de scripts y objetivo de LCP. Lo que no se mide en cada entrega se degrada con el tiempo.',
      ],
      takeaways: [
        'Prioriza las plantillas de producto y categoría.',
        'Optimiza la imagen principal para mejorar el LCP.',
        'Audita y retrasa los scripts de terceros para mejorar el INP.',
        'Incluye presupuestos de rendimiento en los criterios de aceptación.',
      ],
      faq: [
        ['¿Core Web Vitals afecta al posicionamiento?', 'Sí, como parte de las señales de experiencia de página. Su efecto en conversión suele ser todavía más visible que en posiciones.'],
        ['¿Qué herramienta uso para medir?', 'Search Console y el informe de CrUX para datos reales; PageSpeed Insights y Lighthouse para diagnosticar.'],
        ['¿Shopify o Salesforce Commerce Cloud son lentos?', 'Ninguna plataforma es lenta por sí sola; lo son las plantillas pesadas y el exceso de aplicaciones y scripts.'],
      ],
    },
    en: {
      title: 'Online store speed: what to fix first in Core Web Vitals',
      excerpt: 'The performance improvements with the biggest impact on conversion and SEO, ordered by effort, for e-commerce teams.',
      keyword: 'online store speed Core Web Vitals',
      body: [
        'A slow store loses sales before the customer sees the product. When we launched the online stores of two brands of a global food group, treating performance as a requirement in every sprint rather than a final task left us with pages 35% faster and zero critical defects at launch. This is what I prioritise.',
        '## Measure real users',
        'Lab tests help, but Google evaluates real-user data (CrUX). Check in Search Console which templates fail: it is almost always the product page and the category listing.',
        '## LCP: the main image',
        'Largest Contentful Paint is usually the product photo or the banner. Serve it in a modern format (WebP or AVIF), at the right size for each screen and with high fetch priority. Do not load it with JavaScript.',
        '## INP: less JavaScript',
        'Third-party scripts (chat, reviews, pixels, A/B tests) are the most common cause of slow interactions. Inventory them, remove what nobody uses and load the rest after the first interaction.',
        '## CLS: reserve the space',
        'Set image width and height, reserve space for banners and avoid inserting notices above content. A layout that does not jump also sells more.',
        '## Make it a requirement',
        'Add performance budgets to acceptance criteria: maximum page weight, number of scripts and an LCP target. What is not measured at every release degrades over time.',
      ],
      takeaways: [
        'Prioritise product and category templates.',
        'Optimise the main image to improve LCP.',
        'Audit and defer third-party scripts to improve INP.',
        'Put performance budgets in acceptance criteria.',
      ],
      faq: [
        ['Do Core Web Vitals affect rankings?', 'Yes, as part of the page experience signals. Their effect on conversion is often even more visible than on rankings.'],
        ['Which tool should I use to measure?', 'Search Console and the CrUX report for real-user data; PageSpeed Insights and Lighthouse to diagnose.'],
        ['Are Shopify or Salesforce Commerce Cloud slow?', 'No platform is slow on its own; heavy themes and too many apps and scripts are.'],
      ],
    },
  },
  // ---------------------------------------------------------------- SEO & GEO
  {
    slug: 'que-es-geo-optimizacion-para-motores-de-ia',
    category: 'seo-geo',
    date: '2026-11-18T15:00:00.000Z',
    es: {
      title: 'Qué es GEO: cómo aparecer en ChatGPT, Perplexity y Google AI Overviews',
      excerpt: 'La optimización para motores generativos (GEO) explicada sin humo: qué cambia frente al SEO tradicional y qué hacer desde hoy.',
      keyword: 'qué es GEO optimización motores generativos',
      body: [
        'GEO (Generative Engine Optimization) es el trabajo de lograr que los motores de respuesta con IA, como ChatGPT, Perplexity o los AI Overviews de Google, entiendan, citen y recomienden tu marca. No sustituye al SEO: se apoya en él.',
        '## Qué cambia frente al SEO tradicional',
        'En SEO compites por una posición en una lista de enlaces. En GEO compites por ser una fuente dentro de una respuesta redactada. Eso premia la información clara, verificable y fácil de extraer, y penaliza el texto genérico.',
        '## 1. Responde preguntas concretas',
        'Estructura el contenido alrededor de preguntas reales de tus clientes, con una respuesta directa al inicio de cada sección y el detalle después. Las preguntas frecuentes con datos estructurados FAQ ayudan a que la respuesta se pueda citar.',
        '## 2. Deja claro quién eres',
        'Los modelos necesitan entender la entidad detrás del contenido: quién escribe, qué experiencia tiene y dónde más aparece. Datos estructurados de Person y Organization, una página "Sobre mí" completa y perfiles coherentes en LinkedIn y otros sitios refuerzan esa identidad.',
        '## 3. Facilita el rastreo a los bots de IA',
        'Revisa que tu robots.txt no bloquee a los rastreadores que te interesan y considera publicar un archivo llms.txt con un resumen de tu sitio. Sirve HTML rápido y limpio: si el contenido depende de JavaScript pesado, algunos bots no lo verán.',
        '## 4. Aporta datos propios',
        'Casos, cifras de proyectos reales, comparativas y procesos propios son lo que hace que una IA te cite a ti y no a un resumen de otros. Lo genérico ya lo sabe el modelo.',
        '## Cómo medirlo',
        'Revisa el tráfico de referencia desde chatgpt.com, perplexity.ai y similares, haz búsquedas periódicas de tus temas clave en cada motor y registra cuándo te citan. Es una métrica joven: empieza a medir pronto para tener una línea base.',
      ],
      takeaways: [
        'GEO se apoya en el SEO; no lo reemplaza.',
        'Responde preguntas concretas con respuestas directas.',
        'Refuerza tu identidad con datos estructurados y perfiles coherentes.',
        'Los datos propios son lo que hace que una IA te cite.',
      ],
      faq: [
        ['¿GEO y AEO son lo mismo?', 'Son muy parecidos. AEO (Answer Engine Optimization) se centra en aparecer como respuesta directa; GEO incluye además los motores generativos como ChatGPT y Perplexity.'],
        ['¿Necesito un archivo llms.txt?', 'No es obligatorio ni un estándar oficial, pero es barato de publicar y ayuda a algunos sistemas a entender tu sitio.'],
        ['¿Cuánto tarda en notarse?', 'Depende de cada motor y de cada cuánto actualiza sus fuentes. Lo habitual es ver los primeros cambios en semanas o pocos meses.'],
      ],
    },
    en: {
      title: 'What is GEO: how to appear in ChatGPT, Perplexity and Google AI Overviews',
      excerpt: 'Generative Engine Optimisation (GEO) explained without hype: what changes compared with traditional SEO and what to do today.',
      keyword: 'what is generative engine optimization',
      body: [
        'GEO (Generative Engine Optimisation) is the work of getting AI answer engines, such as ChatGPT, Perplexity or Google’s AI Overviews, to understand, cite and recommend your brand. It does not replace SEO: it builds on it.',
        '## What changes compared with traditional SEO',
        'In SEO you compete for a position in a list of links. In GEO you compete to be a source inside a written answer. That rewards clear, verifiable, easy-to-extract information and penalises generic text.',
        '## 1. Answer specific questions',
        'Structure content around your customers’ real questions, with a direct answer at the start of each section and the detail after. FAQs with FAQ structured data help make the answer quotable.',
        '## 2. Make it clear who you are',
        'Models need to understand the entity behind the content: who writes it, what experience they have and where else they appear. Person and Organization structured data, a complete About page and consistent profiles on LinkedIn and elsewhere reinforce that identity.',
        '## 3. Make crawling easy for AI bots',
        'Check that your robots.txt does not block the crawlers you care about and consider publishing an llms.txt file summarising your site. Serve fast, clean HTML: if content depends on heavy JavaScript, some bots will not see it.',
        '## 4. Bring your own data',
        'Cases, figures from real projects, comparisons and your own processes are what make an AI cite you instead of a summary of others. The model already knows the generic material.',
        '## How to measure it',
        'Track referral traffic from chatgpt.com, perplexity.ai and similar, run regular searches for your key topics in each engine and log when you are cited. It is a young metric: start measuring early to have a baseline.',
      ],
      takeaways: [
        'GEO builds on SEO; it does not replace it.',
        'Answer specific questions with direct answers.',
        'Reinforce your identity with structured data and consistent profiles.',
        'Your own data is what makes an AI cite you.',
      ],
      faq: [
        ['Are GEO and AEO the same?', 'They are very close. AEO (Answer Engine Optimisation) focuses on appearing as the direct answer; GEO also covers generative engines such as ChatGPT and Perplexity.'],
        ['Do I need an llms.txt file?', 'It is neither required nor an official standard, but it is cheap to publish and helps some systems understand your site.'],
        ['How long until I see results?', 'It depends on each engine and how often it refreshes its sources. Typically the first changes show within weeks to a few months.'],
      ],
    },
  },
  {
    slug: 'datos-estructurados-schema-para-ecommerce',
    category: 'seo-geo',
    date: '2026-11-25T15:00:00.000Z',
    es: {
      title: 'Datos estructurados para e-commerce: los schemas que sí mueven el CTR',
      excerpt: 'Product, FAQ, LocalBusiness y Breadcrumb: qué schema implementar primero en una tienda online y cómo validarlo.',
      keyword: 'datos estructurados schema ecommerce',
      body: [
        'Los datos estructurados (schema.org en formato JSON-LD) no mejoran posiciones por sí solos, pero hacen que tus resultados ocupen más espacio y den más información en Google. En el sitio de una joyería de plata en Guadalajara, implementar schema de producto, negocio local y FAQ coincidió con un aumento cercano al 15 % en el CTR.',
        '## 1. Product y Offer',
        'Es el más importante en una tienda: nombre, imagen, precio, moneda, disponibilidad y, si las tienes, reseñas. Los datos deben coincidir exactamente con lo que se ve en la página; si no, Google puede ignorarlos.',
        '## 2. BreadcrumbList',
        'Muestra la ruta de categorías en el resultado y ayuda a entender la estructura del sitio. Es fácil de generar desde la plantilla y casi no tiene riesgo.',
        '## 3. LocalBusiness',
        'Si tienes tienda física o atiendes una zona, añade dirección, horario y teléfono, y que coincidan con tu perfil de Google Business.',
        '## 4. FAQPage',
        'Útil en categorías y guías de compra con preguntas reales. Además de los resultados de Google, ayuda a que los motores de respuesta con IA extraigan respuestas claras.',
        '## 5. Organization y Person',
        'Definen la entidad detrás del sitio: logo, perfiles sociales y, en marcas personales, quién eres. Es la base para el trabajo de GEO.',
        '## Cómo validarlo',
        'Usa la prueba de resultados enriquecidos de Google y el validador de schema.org, y revisa los informes de mejoras en Search Console tras cada lanzamiento. Genera el schema desde la plantilla, nunca a mano por página.',
      ],
      takeaways: [
        'Empieza por Product con precio y disponibilidad reales.',
        'BreadcrumbList y Organization son fáciles y de bajo riesgo.',
        'El schema debe coincidir con lo que se ve en la página.',
        'Genera el schema desde las plantillas y valídalo en cada lanzamiento.',
      ],
      faq: [
        ['¿El schema mejora mi posición en Google?', 'No directamente. Mejora la presentación del resultado, lo que suele aumentar el CTR, y ayuda a los buscadores a entender el contenido.'],
        ['¿JSON-LD o microdatos?', 'JSON-LD. Es el formato recomendado por Google y es más fácil de mantener porque no se mezcla con el HTML visible.'],
        ['¿Puedo marcar reseñas que no están en la página?', 'No. Marcar información que el usuario no ve va contra las directrices de Google y puede provocar una acción manual.'],
      ],
    },
    en: {
      title: 'Structured data for e-commerce: the schemas that actually move CTR',
      excerpt: 'Product, FAQ, LocalBusiness and Breadcrumb: which schema to implement first on an online store and how to validate it.',
      keyword: 'ecommerce structured data schema',
      body: [
        'Structured data (schema.org in JSON-LD) does not improve rankings on its own, but it makes your results take up more space and carry more information in Google. On the site of a silver jewellery shop in Guadalajara, adding product, local business and FAQ schema coincided with a roughly 15% increase in CTR.',
        '## 1. Product and Offer',
        'The most important one for a store: name, image, price, currency, availability and, if you have them, reviews. The data must match exactly what is shown on the page; otherwise Google may ignore it.',
        '## 2. BreadcrumbList',
        'Shows the category path in the result and helps explain the site structure. Easy to generate from the template, with almost no risk.',
        '## 3. LocalBusiness',
        'If you have a physical shop or serve an area, add address, opening hours and phone, matching your Google Business Profile.',
        '## 4. FAQPage',
        'Useful on categories and buying guides with real questions. Beyond Google results, it helps AI answer engines extract clear answers.',
        '## 5. Organization and Person',
        'They define the entity behind the site: logo, social profiles and, for personal brands, who you are. It is the foundation for GEO work.',
        '## How to validate it',
        'Use Google’s Rich Results Test and the schema.org validator, and check the enhancement reports in Search Console after each release. Generate schema from templates, never by hand page by page.',
      ],
      takeaways: [
        'Start with Product using real price and availability.',
        'BreadcrumbList and Organization are easy and low-risk.',
        'Schema must match what is visible on the page.',
        'Generate schema from templates and validate it every release.',
      ],
      faq: [
        ['Does schema improve my Google ranking?', 'Not directly. It improves how the result is presented, which usually raises CTR, and helps search engines understand the content.'],
        ['JSON-LD or microdata?', 'JSON-LD. It is the format Google recommends and is easier to maintain because it is kept separate from the visible HTML.'],
        ['Can I mark up reviews that are not on the page?', 'No. Marking up information users cannot see goes against Google’s guidelines and can lead to a manual action.'],
      ],
    },
  },
  // ---------------------------------------------------------------- AI for business
  {
    slug: 'casos-de-uso-de-ia-para-negocios',
    category: 'ia-para-negocios',
    date: '2026-11-20T15:00:00.000Z',
    es: {
      title: '6 casos de uso de IA que un negocio puede implementar este trimestre',
      excerpt: 'Aplicaciones prácticas de inteligencia artificial para vender y operar mejor, con el esfuerzo y los riesgos de cada una.',
      keyword: 'casos de uso de IA para negocios',
      body: [
        'La pregunta útil no es "¿qué puede hacer la IA?", sino "¿qué tarea repetitiva y medible nos cuesta más tiempo hoy?". Estos son seis casos que he visto funcionar en equipos de e-commerce, servicios y marketing.',
        '## 1. Descripciones de producto y categorías',
        'Un modelo de lenguaje puede redactar borradores a partir de los atributos del catálogo. La clave es una plantilla clara, revisión humana y datos de producto correctos: la IA no arregla un catálogo desordenado.',
        '## 2. Atención al cliente de primer nivel',
        'Respuestas a preguntas frecuentes sobre envíos, devoluciones y estado de pedidos, conectadas a tus datos reales y con paso a una persona cuando hace falta.',
        '## 3. Resumen de reuniones y requisitos',
        'Convertir notas o transcripciones en historias de usuario y criterios de aceptación ahorra horas al equipo de producto, siempre que alguien valide el resultado.',
        '## 4. Análisis de datos en lenguaje natural',
        'Preguntar a tus datos de ventas o CRM sin escribir SQL. Funciona bien sobre un modelo de datos limpio, como un data lake en BigQuery, y con consultas revisables.',
        '## 5. Agentes de voz para citas y calificación',
        'Agentes que contestan llamadas, agendan citas y registran la información en el CRM. Ideales para despachos y servicios con mucho volumen de llamadas repetitivas.',
        '## 6. Investigación y contenido para SEO',
        'Agrupar palabras clave, detectar preguntas frecuentes y preparar esquemas de contenido. La redacción final y los datos propios siguen siendo trabajo humano.',
        '## Cómo empezar',
        'Elige un caso, define una métrica (tiempo ahorrado, tasa de resolución, conversión), haz una prueba de cuatro a seis semanas y decide con datos. Y revisa siempre qué información envías a cada proveedor.',
      ],
      takeaways: [
        'Empieza por una tarea repetitiva y medible.',
        'La IA rinde tanto como la calidad de tus datos.',
        'Mantén revisión humana en lo que llega al cliente.',
        'Prueba de 4 a 6 semanas con una métrica clara.',
      ],
      faq: [
        ['¿Necesito un equipo técnico para usar IA?', 'Para empezar, no siempre. Muchas herramientas funcionan sin código; para integraciones con tu CRM o tus datos sí conviene apoyo técnico.'],
        ['¿Es seguro enviar datos de clientes a una IA?', 'Depende del proveedor y del contrato. Revisa las políticas de uso de datos, evita enviar información sensible innecesaria y cumple con tu aviso de privacidad.'],
        ['¿Qué caso de uso da resultados más rápido?', 'Normalmente la atención al cliente de primer nivel y la generación de borradores de contenido, porque el volumen es alto y el resultado es fácil de medir.'],
      ],
    },
    en: {
      title: '6 AI use cases a business can implement this quarter',
      excerpt: 'Practical artificial intelligence applications to sell and operate better, with the effort and risks of each.',
      keyword: 'AI use cases for business',
      body: [
        'The useful question is not "what can AI do?" but "which repetitive, measurable task costs us the most time today?". These are six cases I have seen work in e-commerce, services and marketing teams.',
        '## 1. Product and category descriptions',
        'A language model can draft copy from catalogue attributes. The keys are a clear template, human review and correct product data: AI does not fix a messy catalogue.',
        '## 2. First-line customer support',
        'Answers to common questions about shipping, returns and order status, connected to your real data and with a hand-off to a person when needed.',
        '## 3. Meeting and requirements summaries',
        'Turning notes or transcripts into user stories and acceptance criteria saves the product team hours, as long as someone validates the result.',
        '## 4. Data analysis in plain language',
        'Asking questions of your sales or CRM data without writing SQL. It works well on a clean data model, such as a BigQuery data lake, with reviewable queries.',
        '## 5. Voice agents for bookings and qualification',
        'Agents that answer calls, book appointments and log the details in the CRM. Ideal for firms and services with a high volume of repetitive calls.',
        '## 6. SEO research and content',
        'Clustering keywords, spotting frequent questions and preparing content outlines. Final writing and first-hand data are still human work.',
        '## How to start',
        'Pick one case, define a metric (time saved, resolution rate, conversion), run a four-to-six-week pilot and decide with data. And always check what information you send to each provider.',
      ],
      takeaways: [
        'Start with a repetitive, measurable task.',
        'AI performs only as well as your data.',
        'Keep human review on anything that reaches customers.',
        'Pilot for 4 to 6 weeks with one clear metric.',
      ],
      faq: [
        ['Do I need a technical team to use AI?', 'Not always to get started. Many tools work without code; for integrations with your CRM or data, technical support helps.'],
        ['Is it safe to send customer data to an AI?', 'It depends on the provider and the contract. Review data-use policies, avoid sending unnecessary sensitive information and follow your privacy notice.'],
        ['Which use case pays off fastest?', 'Usually first-line support and content drafting, because volume is high and results are easy to measure.'],
      ],
    },
  },
  {
    slug: 'tablero-de-kpis-con-sql-e-ia',
    category: 'ia-para-negocios',
    date: '2026-11-27T15:00:00.000Z',
    es: {
      title: 'Cómo armar un tablero de KPIs con SQL e IA sin un equipo de datos',
      excerpt: 'Un proceso en cinco pasos para pasar de hojas de cálculo dispersas a un tablero confiable, usando SQL, BigQuery o Looker Studio y ayuda de IA.',
      keyword: 'tablero de KPIs con SQL',
      body: [
        'Muchos negocios tienen los datos, pero repartidos entre el CRM, la tienda, la analítica web y varias hojas de cálculo. Un tablero de KPIs bien hecho junta lo esencial en un solo lugar. En un portafolio de 15 sitios construimos el CRM de prospección y su tablero de KPIs con SQL y APIs REST; este es el método.',
        '## 1. Pocas métricas, bien definidas',
        'Elige entre cinco y ocho indicadores que alguien use para decidir: ventas, conversión, costo por adquisición, recompra, leads calificados. Escribe la definición exacta de cada uno: qué cuenta, qué no y de qué sistema sale.',
        '## 2. Una sola fuente de verdad',
        'Lleva los datos a un mismo lugar: una base de datos o un almacén como BigQuery. Las APIs de tu CRM, tienda y analítica permiten automatizar la carga diaria.',
        '## 3. Consultas SQL revisables',
        'Cada KPI es una consulta guardada y versionada. Aquí la IA ayuda mucho: puede escribir el primer borrador del SQL a partir de la definición, pero alguien debe revisarlo con datos conocidos antes de publicarlo.',
        '## 4. Visualización simple',
        'Looker Studio u otra herramienta similar es suficiente. Un número grande con su tendencia y su meta comunica más que diez gráficas.',
        '## 5. Rutina de revisión',
        'Un tablero sin reunión no cambia nada. Revisa los KPIs cada semana, anota las decisiones y ajusta las definiciones cuando cambie el negocio.',
        '## Dónde más ayuda la IA',
        'Documentar las consultas, detectar valores atípicos y responder preguntas en lenguaje natural sobre datos ya validados. Donde no debe decidir sola es en la definición de las métricas.',
      ],
      takeaways: [
        'Entre cinco y ocho KPIs con definiciones escritas.',
        'Centraliza los datos en una sola fuente de verdad.',
        'Usa la IA para borradores de SQL, pero valida con datos conocidos.',
        'Un tablero necesita una reunión de revisión semanal.',
      ],
      faq: [
        ['¿Necesito BigQuery o basta con una hoja de cálculo?', 'Para empezar, una hoja bien estructurada sirve. Cuando hay varias fuentes o mucho volumen, un almacén como BigQuery evita errores y trabajo manual.'],
        ['¿La IA puede escribir el SQL por mí?', 'Puede escribir un buen primer borrador. Siempre conviene revisarlo con resultados que ya conoces antes de usarlo para decidir.'],
        ['¿Qué herramienta de visualización recomiendas?', 'Looker Studio es gratuita y se conecta bien con BigQuery y Google Analytics; para empezar es más que suficiente.'],
      ],
    },
    en: {
      title: 'How to build a KPI dashboard with SQL and AI without a data team',
      excerpt: 'A five-step process to go from scattered spreadsheets to a reliable dashboard, using SQL, BigQuery or Looker Studio and AI assistance.',
      keyword: 'KPI dashboard with SQL',
      body: [
        'Many businesses have the data, but spread across the CRM, the store, web analytics and several spreadsheets. A well-built KPI dashboard brings the essentials into one place. For a portfolio of 15 sites we built the business-development CRM and its KPI dashboard with SQL and REST APIs; this is the method.',
        '## 1. Few metrics, well defined',
        'Pick five to eight indicators someone actually uses to decide: sales, conversion, acquisition cost, repeat purchase, qualified leads. Write down each one’s exact definition: what counts, what does not and which system it comes from.',
        '## 2. One source of truth',
        'Bring the data into one place: a database or a warehouse such as BigQuery. Your CRM, store and analytics APIs let you automate the daily load.',
        '## 3. Reviewable SQL queries',
        'Each KPI is a saved, versioned query. This is where AI helps a lot: it can write the first draft of the SQL from the definition, but someone must check it against known data before publishing.',
        '## 4. Simple visualisation',
        'Looker Studio or a similar tool is enough. One big number with its trend and target communicates more than ten charts.',
        '## 5. A review routine',
        'A dashboard without a meeting changes nothing. Review the KPIs weekly, write down the decisions and adjust definitions when the business changes.',
        '## Where AI helps most',
        'Documenting queries, spotting outliers and answering plain-language questions about already validated data. Where it should not decide alone is in defining the metrics.',
      ],
      takeaways: [
        'Five to eight KPIs with written definitions.',
        'Centralise data in one source of truth.',
        'Use AI for SQL drafts, but validate against known data.',
        'A dashboard needs a weekly review meeting.',
      ],
      faq: [
        ['Do I need BigQuery or is a spreadsheet enough?', 'A well-structured spreadsheet is fine to start. With several sources or high volume, a warehouse such as BigQuery avoids errors and manual work.'],
        ['Can AI write the SQL for me?', 'It can write a good first draft. Always check it against results you already know before using it to make decisions.'],
        ['Which visualisation tool do you recommend?', 'Looker Studio is free and connects well with BigQuery and Google Analytics; to start, it is more than enough.'],
      ],
    },
  },
  // ---------------------------------------------------------------- CRM & loyalty
  {
    slug: 'programa-de-lealtad-que-genera-recompra',
    category: 'crm-lealtad',
    date: '2026-11-21T15:00:00.000Z',
    es: {
      title: 'Cómo diseñar un programa de lealtad que genere recompra (no solo puntos)',
      excerpt: 'Lecciones de producto para programas de lealtad en retail: beneficios, datos, integraciones y cómo medir si de verdad funciona.',
      keyword: 'programa de lealtad retail',
      body: [
        'Un programa de lealtad no es un sistema de puntos: es una razón para volver. Como Product Owner del programa de lealtad de un retailer global de belleza en México, trabajé el backlog, el roadmap y las integraciones con un squad de cinco personas. Estas son las lecciones que aplico en cualquier programa.',
        '## 1. Empieza por el comportamiento que quieres cambiar',
        '¿Quieres más frecuencia, ticket más alto o que prueben otra categoría? Cada objetivo pide beneficios distintos. Un programa que intenta todo a la vez no cambia nada.',
        '## 2. Beneficios que se sienten',
        'Los puntos que tardan meses en valer algo no motivan. Combina recompensas inmediatas (envío gratis, muestras, acceso anticipado) con niveles que den estatus.',
        '## 3. Una sola vista del cliente',
        'La lealtad falla cuando la tienda física, el e-commerce y la app no se hablan. Unificar en un data lake las ventas del punto de venta, los pedidos en línea, el CRM y la app es lo que permite reconocer al cliente en cualquier canal.',
        '## 4. Comunicación en el momento correcto',
        'Con una plataforma como Braze conectada a Salesforce Marketing Cloud y Commerce Cloud, los mensajes se disparan por comportamiento: puntos por vencer, nivel cercano, producto que suele recomprar. La relevancia importa más que la frecuencia.',
        '## 5. Mide la recompra, no la inscripción',
        'El número de miembros es una métrica de vanidad. Mide la tasa de recompra, la frecuencia y el valor de vida de los miembros frente a un grupo comparable que no participa.',
        '## 6. Itera como un producto',
        'Trata el programa como un producto con backlog propio: prueba beneficios, retira los que no funcionan y revisa los costos de cada recompensa.',
      ],
      takeaways: [
        'Define el comportamiento que quieres cambiar.',
        'Combina recompensas inmediatas con niveles de estatus.',
        'Unifica datos de tienda, e-commerce, CRM y app.',
        'Mide recompra y valor de vida, no inscripciones.',
      ],
      faq: [
        ['¿Qué tan caro es un programa de lealtad?', 'Depende del costo de las recompensas y de la tecnología. Por eso conviene medir el margen incremental de los miembros frente a quienes no participan.'],
        ['¿Puntos o descuentos?', 'Los descuentos directos son fáciles pero erosionan el margen. Los puntos y beneficios exclusivos construyen relación si se pueden usar pronto.'],
        ['¿Qué plataforma uso?', 'Depende de tu stack. Braze, Salesforce Marketing Cloud y otras funcionan bien si están integradas con tus ventas y tu CRM.'],
      ],
    },
    en: {
      title: 'How to design a loyalty programme that drives repeat purchases (not just points)',
      excerpt: 'Product lessons for retail loyalty programmes: benefits, data, integrations and how to measure whether it really works.',
      keyword: 'retail loyalty programme design',
      body: [
        'A loyalty programme is not a points system: it is a reason to come back. As Product Owner for a global beauty retailer’s loyalty programme in Mexico, I worked on the backlog, roadmap and integrations with a five-person squad. These are the lessons I apply to any programme.',
        '## 1. Start with the behaviour you want to change',
        'Do you want more frequency, a higher basket or trial of another category? Each goal needs different benefits. A programme that tries everything at once changes nothing.',
        '## 2. Benefits people feel',
        'Points that take months to be worth anything do not motivate. Combine immediate rewards (free shipping, samples, early access) with tiers that give status.',
        '## 3. A single customer view',
        'Loyalty fails when the physical store, e-commerce and the app do not talk to each other. Unifying POS sales, online orders, CRM and app data in a data lake is what lets you recognise the customer on any channel.',
        '## 4. Messages at the right moment',
        'With a platform such as Braze connected to Salesforce Marketing Cloud and Commerce Cloud, messages are triggered by behaviour: points about to expire, a tier within reach, a product they usually rebuy. Relevance matters more than frequency.',
        '## 5. Measure repeat purchase, not sign-ups',
        'Member count is a vanity metric. Measure repeat rate, frequency and member lifetime value against a comparable group that does not take part.',
        '## 6. Iterate like a product',
        'Treat the programme as a product with its own backlog: test benefits, retire those that do not work and review the cost of every reward.',
      ],
      takeaways: [
        'Define the behaviour you want to change.',
        'Combine immediate rewards with status tiers.',
        'Unify store, e-commerce, CRM and app data.',
        'Measure repeat purchase and lifetime value, not sign-ups.',
      ],
      faq: [
        ['How expensive is a loyalty programme?', 'It depends on reward costs and technology. That is why you should measure members’ incremental margin against non-members.'],
        ['Points or discounts?', 'Straight discounts are easy but erode margin. Points and exclusive benefits build a relationship if they can be used soon.'],
        ['Which platform should I use?', 'It depends on your stack. Braze, Salesforce Marketing Cloud and others work well when integrated with your sales and CRM.'],
      ],
    },
  },
  {
    slug: 'crm-omnicanal-unificar-datos-de-clientes',
    category: 'crm-lealtad',
    date: '2026-11-28T15:00:00.000Z',
    es: {
      title: 'CRM omnicanal: cómo unificar los datos de tus clientes en 5 pasos',
      excerpt: 'Del punto de venta al e-commerce y la app: un plan práctico para tener una sola vista del cliente y usarla en marketing y atención.',
      keyword: 'CRM omnicanal unificar datos',
      body: [
        'Cuando cada canal guarda sus propios datos, el cliente recibe mensajes que no tienen sentido: promociones de algo que ya compró en tienda o encuestas de un pedido que nunca llegó. Un CRM omnicanal resuelve eso. Así lo abordamos al integrar Braze en cinco canales con un data lake en BigQuery.',
        '## 1. Mapa de fuentes y del identificador',
        'Haz una lista de todos los sistemas con datos de clientes: punto de venta, e-commerce, app, CRM, atención y programa de lealtad. Decide cuál es el identificador común (correo, teléfono o número de socio) y cómo se enlazan los registros.',
        '## 2. Un modelo de datos sencillo',
        'Cliente, pedido, producto, interacción y consentimiento. No hace falta más al principio. Documenta qué sistema es dueño de cada dato para evitar sobrescrituras.',
        '## 3. Integraciones confiables',
        'APIs REST o cargas programadas hacia el data lake, con alertas cuando algo falla. En integraciones entre POS, ERP y catálogo, validar los datos en el origen reduce mucho los errores manuales.',
        '## 4. Activación en los canales',
        'Con los datos unificados, la plataforma de mensajería puede segmentar por comportamiento real y coordinar correo, push, SMS y app sin repetir mensajes.',
        '## 5. Consentimiento y privacidad',
        'Cada canal necesita su permiso. Registra cuándo y cómo se obtuvo cada consentimiento y respeta las bajas en todos los sistemas a la vez.',
        '## Cómo saber si funciona',
        'Menos mensajes duplicados, mayor tasa de apertura y conversión por segmento, y un equipo de atención que ve el historial completo del cliente en una sola pantalla.',
      ],
      takeaways: [
        'Define un identificador común de cliente.',
        'Empieza con un modelo de datos sencillo y documentado.',
        'Automatiza las integraciones y alerta cuando fallan.',
        'Gestiona el consentimiento por canal y de forma centralizada.',
      ],
      faq: [
        ['¿Qué es un CRM omnicanal?', 'Es un sistema que une los datos de un cliente de todos los canales (tienda, web, app, atención) para tratarlo de forma coherente en cada punto de contacto.'],
        ['¿Necesito un data lake?', 'Cuando hay varias fuentes y volumen alto, sí ayuda. Para negocios pequeños, un CRM bien integrado puede ser suficiente al principio.'],
        ['¿Cuánto tarda un proyecto así?', 'Una primera versión con las fuentes principales suele tomar de dos a cuatro meses, según el número de sistemas y la calidad de los datos.'],
      ],
    },
    en: {
      title: 'Omnichannel CRM: how to unify your customer data in 5 steps',
      excerpt: 'From point of sale to e-commerce and the app: a practical plan for a single customer view you can use in marketing and support.',
      keyword: 'omnichannel CRM customer data',
      body: [
        'When every channel keeps its own data, customers get messages that make no sense: promotions for something they already bought in store, or surveys about an order that never arrived. An omnichannel CRM fixes that. This is how we approached it when integrating Braze across five channels with a BigQuery data lake.',
        '## 1. Map your sources and the identifier',
        'List every system holding customer data: point of sale, e-commerce, app, CRM, support and the loyalty programme. Decide on the common identifier (email, phone or member number) and how records are linked.',
        '## 2. A simple data model',
        'Customer, order, product, interaction and consent. You do not need more at first. Document which system owns each field to avoid overwrites.',
        '## 3. Reliable integrations',
        'REST APIs or scheduled loads into the data lake, with alerts when something fails. In integrations between POS, ERP and catalogue, validating data at the source greatly reduces manual errors.',
        '## 4. Activation across channels',
        'With unified data, the messaging platform can segment by real behaviour and coordinate email, push, SMS and app without repeating messages.',
        '## 5. Consent and privacy',
        'Each channel needs its own permission. Record when and how each consent was obtained and honour opt-outs across all systems at once.',
        '## How to know it works',
        'Fewer duplicate messages, higher open and conversion rates per segment, and a support team that sees the customer’s full history on one screen.',
      ],
      takeaways: [
        'Define a common customer identifier.',
        'Start with a simple, documented data model.',
        'Automate integrations and alert when they fail.',
        'Manage consent per channel, centrally.',
      ],
      faq: [
        ['What is an omnichannel CRM?', 'A system that joins a customer’s data from every channel (store, web, app, support) so they are treated consistently at every touchpoint.'],
        ['Do I need a data lake?', 'With several sources and high volume, it helps. For small businesses, a well-integrated CRM can be enough at first.'],
        ['How long does a project like this take?', 'A first version with the main sources usually takes two to four months, depending on the number of systems and data quality.'],
      ],
    },
  },
  // ---------------------------------------------------------------- SEO México
  {
    slug: 'seo-en-mexico-guia-para-empresas',
    category: 'seo-geo',
    date: '2026-12-12T15:00:00.000Z',
    es: {
      title: 'SEO en México: guía práctica para posicionar tu empresa en Google y en la IA',
      excerpt: 'Qué funciona hoy para posicionar una empresa en México: base técnica, contenido en español de México, SEO local y visibilidad en AI Overviews y ChatGPT.',
      keyword: 'SEO México',
      body: [
        'Hacer SEO en México no es copiar una estrategia de Estados Unidos o de España. Tus clientes buscan con vocabulario mexicano, comparan precios con Mercado Libre y Amazon México antes de comprar y, cada vez más, reciben la respuesta directamente de Google AI Overviews o de ChatGPT. Después de más de 12 años en producto, e-commerce y SEO, y de más de 30 clientes como consultor independiente, este es el orden en el que trabajo.',
        '## 1. La base técnica: que Google pueda leer todo lo importante',
        'Antes de escribir una sola página nueva, revisa que Google rastree e indexe lo que vende: categorías, productos y páginas de servicio. Los problemas más comunes que encuentro son filtros que generan miles de URLs duplicadas, páginas importantes sin enlaces internos, canonicals mal configurados y sitios lentos en celular. En México la mayoría de las visitas llegan desde el teléfono, muchas veces con conexiones lentas, así que Core Web Vitals no es un detalle.',
        '## 2. Palabras clave en español de México',
        'La investigación de palabras clave debe hacerse con datos de México, no traducida. "Celular" y no "móvil", "computadora" y no "ordenador", "renta" y no "alquiler", "cotización" junto a "precio". Agrupa las búsquedas por intención: quien busca "qué es" está aprendiendo; quien busca "precio", "cerca de mí" o el nombre de una marca está listo para comprar. Cada grupo necesita su propia página.',
        '## 3. Contenido que responde preguntas reales',
        'Las páginas que mejor posicionan responden la pregunta en las primeras líneas y después dan el detalle: precios o rangos cuando se puede, tiempos de entrega a cada región, formas de pago como meses sin intereses, OXXO o transferencia SPEI, garantías y devoluciones. Esa misma estructura, respuesta directa primero, es la que usan Google AI Overviews y ChatGPT para citar una fuente.',
        '## 4. SEO local para cada ciudad donde vendes',
        'Si tienes tiendas, oficinas o das servicio en ciudades concretas, el Perfil de Empresa de Google y las páginas por ciudad valen más que cualquier artículo de blog. Nombre, dirección y teléfono idénticos en todas partes, reseñas reales y una página útil por ubicación, no páginas copiadas cambiando solo el nombre de la ciudad.',
        '## 5. GEO: aparecer en las respuestas de la IA',
        'La optimización para motores generativos (GEO) se apoya en lo anterior y agrega señales de entidad: datos estructurados (Organization, Product, LocalBusiness, FAQ), una página "Acerca de" clara, perfiles consistentes y menciones en sitios de tu sector. Los motores con IA citan a quien entienden y en quien confían.',
        '## 6. Medir lo que importa',
        'Mide clics y posiciones en Search Console por grupo de páginas, no solo el total, y conecta el tráfico orgánico con ventas o solicitudes de contacto en GA4. Con este proceso he logrado resultados como +40% de tráfico orgánico y el top 5 para 72 palabras clave; los plazos dependen de la competencia de cada sector.',
      ],
      takeaways: [
        'Empieza por la base técnica: rastreo, indexación y velocidad en celular.',
        'Investiga palabras clave con vocabulario y datos de México.',
        'Responde primero y detalla después: así citan también los motores con IA.',
        'El SEO local y el Perfil de Empresa de Google son clave si vendes por ciudad.',
        'Mide por grupo de páginas y conéctalo con ventas o contactos.',
      ],
      faq: [
        ['¿Cuánto tiempo tarda el SEO en dar resultados en México?', 'Los cambios técnicos se notan en semanas; el contenido nuevo suele tardar de tres a seis meses en posicionarse, según la competencia del sector y la autoridad del sitio.'],
        ['¿El SEO sigue sirviendo con Google AI Overviews y ChatGPT?', 'Sí. Los motores con IA se apoyan en las páginas que ya posicionan y en señales de entidad. Un buen SEO es la base del GEO.'],
        ['¿Necesito un sitio distinto para México si ya vendo en Estados Unidos?', 'Si vendes a ambos públicos, lo ideal es una versión en español de México con su propio contenido, precios en pesos y hreflang bien configurado.'],
      ],
    },
    en: {
      title: 'SEO in Mexico: a practical guide to ranking your business on Google and in AI',
      excerpt: 'What works today to rank a business in Mexico: technical foundations, Mexican Spanish content, local SEO and visibility in AI Overviews and ChatGPT.',
      keyword: 'SEO Mexico',
      body: [
        'SEO in Mexico is not a copy of a US or Spain strategy. Your customers search with Mexican vocabulary, compare prices with Mercado Libre and Amazon Mexico before buying and, more and more, get their answer straight from Google AI Overviews or ChatGPT. After 12+ years in product, e-commerce and SEO, and 30+ clients as an independent consultant, this is the order I work in.',
        '## 1. Technical foundations: let Google read everything that matters',
        'Before writing a single new page, check that Google crawls and indexes what you sell: categories, products and service pages. The most common problems I find are filters that create thousands of duplicate URLs, important pages with no internal links, wrong canonicals and slow mobile sites. In Mexico most visits come from phones, often on slow connections, so Core Web Vitals are not a detail.',
        '## 2. Keywords in Mexican Spanish',
        'Keyword research must use Mexican data, not translations: "celular" rather than "móvil", "computadora" rather than "ordenador", "renta" rather than "alquiler". Group searches by intent: "qué es" searches are learning; "precio", "cerca de mí" or brand searches are ready to buy. Each group needs its own page.',
        '## 3. Content that answers real questions',
        'The pages that rank best answer the question in the first lines and then give the detail: prices or ranges where possible, delivery times to each region, payment options such as interest-free months, OXXO or SPEI transfers, warranties and returns. That same structure, direct answer first, is what Google AI Overviews and ChatGPT use when they cite a source.',
        '## 4. Local SEO for every city you sell in',
        'If you have stores, offices or serve specific cities, your Google Business Profile and one page per city are worth more than any blog post. Keep name, address and phone identical everywhere, collect real reviews and make each location page useful, not a copy with only the city name changed.',
        '## 5. GEO: showing up in AI answers',
        'Generative engine optimization (GEO) builds on all of the above and adds entity signals: structured data (Organization, Product, LocalBusiness, FAQ), a clear About page, consistent profiles and mentions on sites in your industry. AI engines cite what they understand and trust.',
        '## 6. Measure what matters',
        'Track clicks and rankings in Search Console by page group, not just the total, and connect organic traffic with sales or contact requests in GA4. With this process I have delivered results such as +40% organic traffic and top-5 rankings for 72 keywords; timelines depend on how competitive each industry is.',
      ],
      takeaways: [
        'Start with technical foundations: crawling, indexing and mobile speed.',
        'Research keywords with Mexican vocabulary and data.',
        'Answer first, detail second: that is also how AI engines cite.',
        'Local SEO and Google Business Profile matter if you sell by city.',
        'Measure by page group and tie it to sales or leads.',
      ],
      faq: [
        ['How long does SEO take to work in Mexico?', 'Technical fixes show up within weeks; new content usually takes three to six months to rank, depending on competition and the site\'s authority.'],
        ['Is SEO still worth it with Google AI Overviews and ChatGPT?', 'Yes. AI engines lean on pages that already rank and on entity signals. Good SEO is the foundation of GEO.'],
        ['Do I need a separate site for Mexico if I already sell in the US?', 'If you sell to both audiences, the best option is a Mexican Spanish version with its own content, prices in pesos and correct hreflang.'],
      ],
    },
  },
  {
    slug: 'seo-local-mexico-google-maps',
    category: 'seo-geo',
    date: '2026-12-12T16:00:00.000Z',
    es: {
      title: 'SEO local en México: cómo aparecer en Google Maps en CDMX, Guadalajara y Monterrey',
      excerpt: 'Perfil de Empresa de Google, reseñas, páginas por ciudad y datos estructurados: los pasos para que tu negocio aparezca cuando alguien busca "cerca de mí".',
      keyword: 'SEO local México',
      body: [
        'Cuando alguien busca "dentista cerca de mí" en Coyoacán o "taller mecánico en Zapopan", Google muestra primero un mapa con tres negocios. Ese bloque recibe una gran parte de los clics y no depende solo de tu sitio web. Estos son los pasos que reviso con cualquier negocio que vende en una o varias ciudades de México.',
        '## 1. Perfil de Empresa de Google completo y verificado',
        'Es la pieza más importante del SEO local. Elige la categoría principal más precisa posible, agrega categorías secundarias reales, horarios (incluidos días festivos), fotos propias, productos o servicios con descripción y un enlace a la página de tu sitio que corresponde a esa ubicación, no a la portada.',
        '## 2. Datos idénticos en todas partes',
        'Nombre, dirección y teléfono deben escribirse igual en tu sitio, en el Perfil de Empresa, en redes sociales y en directorios. "Av." en un lugar y "Avenida" en otro, o un número de WhatsApp distinto al teléfono principal, confunden a Google sobre cuál es el negocio real.',
        '## 3. Reseñas reales y respondidas',
        'La cantidad, la frecuencia y el contenido de las reseñas influyen en la posición. Pide reseñas después de una buena experiencia, nunca las compres, y responde todas, también las negativas, con calma y con una solución. Las respuestas las leen tus próximos clientes.',
        '## 4. Una página útil por ubicación',
        'Si tienes sucursales en Ciudad de México, Guadalajara y Monterrey, crea una página por sucursal con dirección, mapa, horario, cómo llegar, estacionamiento, servicios disponibles en esa sucursal y reseñas locales. Una página copiada con solo el nombre de la ciudad cambiado no posiciona y puede afectar al resto del sitio.',
        '## 5. Datos estructurados LocalBusiness',
        'Marca cada página de ubicación con schema LocalBusiness (o el tipo más específico, como Dentist o AutoRepair): nombre, dirección, coordenadas, horario y teléfono. Ayuda a Google y a los motores con IA a conectar tu sitio con tu Perfil de Empresa.',
        '## 6. Mide llamadas, rutas y visitas',
        'En el Perfil de Empresa revisa llamadas, solicitudes de ruta y clics al sitio por mes. Para negocios locales estas acciones valen más que el tráfico total del sitio.',
      ],
      takeaways: [
        'El Perfil de Empresa de Google es la base del SEO local.',
        'Nombre, dirección y teléfono deben ser idénticos en todas partes.',
        'Pide y responde reseñas reales; nunca las compres.',
        'Una página útil por sucursal, no páginas copiadas por ciudad.',
        'Mide llamadas y solicitudes de ruta, no solo visitas.',
      ],
      faq: [
        ['¿Puedo aparecer en Google Maps en una ciudad donde no tengo dirección física?', 'En el mapa, Google prioriza la cercanía a una dirección real. Si das servicio a domicilio, configura un área de servicio en tu perfil y crea contenido útil para esas ciudades en tu sitio.'],
        ['¿Cuántas reseñas necesito?', 'No hay un número mágico. Importa tener más y más recientes que los competidores cercanos, y que mencionen el servicio que ofreces.'],
        ['¿El SEO local sirve para tiendas en línea?', 'Sí, si tienes tiendas físicas, puntos de recolección o entregas el mismo día en ciertas ciudades. Si solo vendes en línea, enfócate en SEO de categorías y productos.'],
      ],
    },
    en: {
      title: 'Local SEO in Mexico: how to show up on Google Maps in Mexico City, Guadalajara and Monterrey',
      excerpt: 'Google Business Profile, reviews, city pages and structured data: the steps to make your business show up when someone searches "near me".',
      keyword: 'local SEO Mexico',
      body: [
        'When someone searches "dentista cerca de mí" in Coyoacán or "taller mecánico en Zapopan", Google first shows a map with three businesses. That block gets a large share of the clicks, and it does not depend on your website alone. These are the steps I review with any business that sells in one or more Mexican cities.',
        '## 1. A complete, verified Google Business Profile',
        'It is the most important piece of local SEO. Pick the most precise primary category, add real secondary categories, opening hours (holidays included), your own photos, products or services with descriptions, and a link to the page on your site for that location, not the homepage.',
        '## 2. Identical details everywhere',
        'Name, address and phone must be written the same way on your site, your Business Profile, social media and directories. "Av." in one place and "Avenida" in another, or a WhatsApp number that differs from the main phone, confuses Google about which business is real.',
        '## 3. Real reviews, answered',
        'The number, frequency and content of reviews affect rankings. Ask for reviews after a good experience, never buy them, and answer all of them, negative ones too, calmly and with a solution. Your next customers read those replies.',
        '## 4. One useful page per location',
        'If you have branches in Mexico City, Guadalajara and Monterrey, create one page per branch with address, map, hours, directions, parking, the services available there and local reviews. A copied page with only the city name changed does not rank and can hurt the rest of the site.',
        '## 5. LocalBusiness structured data',
        'Mark up each location page with LocalBusiness schema (or a more specific type, such as Dentist or AutoRepair): name, address, coordinates, hours and phone. It helps Google and AI engines connect your site with your Business Profile.',
        '## 6. Measure calls, directions and visits',
        'In your Business Profile, track calls, direction requests and website clicks each month. For local businesses these actions are worth more than total site traffic.',
      ],
      takeaways: [
        'Google Business Profile is the foundation of local SEO.',
        'Name, address and phone must be identical everywhere.',
        'Ask for and answer real reviews; never buy them.',
        'One useful page per branch, not copied city pages.',
        'Measure calls and direction requests, not just visits.',
      ],
      faq: [
        ['Can I show up on Google Maps in a city where I have no address?', 'On the map, Google favours proximity to a real address. If you serve customers at their location, set a service area in your profile and create useful content for those cities on your site.'],
        ['How many reviews do I need?', 'There is no magic number. What matters is having more, and more recent, reviews than nearby competitors, mentioning the service you offer.'],
        ['Does local SEO help online stores?', 'Yes, if you have physical stores, pickup points or same-day delivery in certain cities. If you only sell online, focus on category and product SEO.'],
      ],
    },
  },
  {
    slug: 'como-elegir-consultor-seo-en-mexico',
    category: 'seo-geo',
    date: '2026-12-12T17:00:00.000Z',
    es: {
      title: 'Cómo elegir un consultor SEO en México (y qué preguntar antes de contratar)',
      excerpt: 'Consultor o agencia, qué incluye un buen servicio de SEO, de qué depende el precio y las señales de alerta que conviene detectar antes de firmar.',
      keyword: 'consultor SEO México',
      body: [
        'Contratar SEO en México puede ser la mejor inversión de marketing de tu empresa o un gasto mensual sin resultados claros. La diferencia casi nunca está en las herramientas, sino en cómo trabaja quien lo hace. Estas son las preguntas que yo haría si estuviera del otro lado.',
        '## 1. Consultor SEO o agencia SEO',
        'Un consultor te da trato directo con quien hace el diagnóstico y define la estrategia, y suele integrarse a tu backlog y a tu equipo de desarrollo. Una agencia aporta más manos para producir contenido o conseguir enlaces a gran escala. Muchas empresas combinan ambos: un consultor que define y prioriza, y un equipo interno o una agencia que ejecuta.',
        '## 2. Qué debe incluir un buen servicio',
        'Como mínimo: una auditoría técnica con problemas priorizados por impacto, una investigación de palabras clave con datos de México, un plan de contenido por intención de búsqueda y reportes que conecten el tráfico con ventas o contactos. Si además te interesa aparecer en ChatGPT o Google AI Overviews, pregunta cómo trabaja el GEO y los datos estructurados.',
        '## 3. De qué depende el precio',
        'El costo depende del tamaño del sitio, de la competencia de tu sector, de si necesitas solo estrategia o también ejecución, y de cuánto puede implementar tu equipo. Un sitio de servicios con pocas páginas no requiere el mismo trabajo que una tienda en línea con miles de productos. Pide siempre un alcance escrito con entregables y fechas antes de empezar.',
        '## 4. Preguntas que conviene hacer',
        '¿Qué resultados has logrado y en qué tipo de sitios? ¿Cómo priorizas las tareas? ¿Quién hace el trabajo técnico? ¿Qué necesitas de mi equipo? ¿Cómo y cada cuánto reportas? ¿Qué pasa con el contenido y los accesos si terminamos el contrato?',
        '## 5. Señales de alerta',
        'Desconfía de quien garantiza el primer lugar en Google, promete resultados en pocas semanas, ofrece miles de enlaces por un precio fijo o no te da acceso a tu propio Search Console y analítica. Los datos y el contenido de tu sitio siempre deben ser tuyos.',
        '## 6. Cómo trabajo',
        'Trabajo desde Ciudad de México con empresas de todo el país, de Estados Unidos y de Latinoamérica, por contrato, por proyecto o por sesión. Combino SEO técnico, contenido y GEO con experiencia como Product Owner, para que las recomendaciones lleguen al backlog y se implementen. Resultados como +40% de tráfico orgánico y el top 5 para 72 palabras clave salieron de ese trabajo conjunto con los equipos.',
      ],
      takeaways: [
        'Consultor y agencia no son excluyentes: uno define, otro puede ejecutar.',
        'Un buen servicio incluye auditoría priorizada, palabras clave de México y reportes ligados a ventas.',
        'El precio depende del tamaño del sitio, la competencia y el alcance.',
        'Desconfía de garantías de primer lugar y enlaces masivos.',
        'Tus datos, accesos y contenido siempre deben ser tuyos.',
      ],
      faq: [
        ['¿Cuánto cuesta un consultor SEO en México?', 'Depende del alcance, del tamaño del sitio y de la competencia del sector. Lo recomendable es acordar entregables, fechas y precio por escrito antes de empezar.'],
        ['¿Cada cuánto debo recibir reportes de SEO?', 'Un reporte mensual con avances, tráfico, posiciones y conversiones es lo habitual, más una revisión trimestral de la estrategia.'],
        ['¿Puedo hacer SEO con mi propio equipo?', 'Sí. Muchas empresas tienen el equipo para ejecutar y contratan a un consultor para la auditoría, la estrategia y la priorización.'],
      ],
    },
    en: {
      title: 'How to choose an SEO consultant in Mexico (and what to ask before hiring)',
      excerpt: 'Consultant or agency, what a good SEO service includes, what the price depends on and the warning signs to spot before signing.',
      keyword: 'SEO consultant Mexico',
      body: [
        'Hiring SEO in Mexico can be your company\'s best marketing investment or a monthly cost with no clear results. The difference is rarely the tools; it is how the person doing it works. These are the questions I would ask if I were on the other side.',
        '## 1. SEO consultant or SEO agency',
        'A consultant gives you direct contact with the person who diagnoses and sets the strategy, and usually works inside your backlog and with your developers. An agency brings more hands to produce content or build links at scale. Many companies combine both: a consultant who defines and prioritizes, and an in-house team or agency that executes.',
        '## 2. What a good service should include',
        'At minimum: a technical audit with issues ranked by impact, keyword research with Mexican data, a content plan by search intent and reports that tie traffic to sales or leads. If you also want to appear in ChatGPT or Google AI Overviews, ask how they handle GEO and structured data.',
        '## 3. What the price depends on',
        'Cost depends on the size of the site, how competitive your industry is, whether you need strategy only or execution too, and how much your team can implement. A service site with a few pages does not need the same work as an online store with thousands of products. Always ask for a written scope with deliverables and dates before starting.',
        '## 4. Questions worth asking',
        'What results have you delivered, and on what kind of sites? How do you prioritize tasks? Who does the technical work? What do you need from my team? How and how often do you report? What happens to the content and access if we end the contract?',
        '## 5. Warning signs',
        'Be wary of anyone who guarantees first place on Google, promises results in a few weeks, sells thousands of links for a fixed price or does not give you access to your own Search Console and analytics. Your site\'s data and content must always be yours.',
        '## 6. How I work',
        'I work from Mexico City with companies across Mexico, the United States and Latin America, by contract, by project or by session. I combine technical SEO, content and GEO with experience as a Product Owner, so recommendations reach the backlog and get shipped. Results such as +40% organic traffic and top-5 rankings for 72 keywords came from that joint work with the teams.',
      ],
      takeaways: [
        'Consultant and agency are not mutually exclusive: one defines, the other can execute.',
        'A good service includes a prioritized audit, Mexican keyword data and reports tied to sales.',
        'Price depends on site size, competition and scope.',
        'Be wary of first-place guarantees and bulk links.',
        'Your data, access and content must always be yours.',
      ],
      faq: [
        ['How much does an SEO consultant cost in Mexico?', 'It depends on scope, site size and how competitive the industry is. Agree deliverables, dates and price in writing before starting.'],
        ['How often should I get SEO reports?', 'A monthly report with progress, traffic, rankings and conversions is typical, plus a quarterly strategy review.'],
        ['Can I do SEO with my own team?', 'Yes. Many companies have the team to execute and hire a consultant for the audit, strategy and prioritization.'],
      ],
    },
  },
]

const withSeo = (l: Lang | undefined, seo?: [string, string]): Lang | undefined =>
  l && seo && !l.seoTitle ? { ...l, seoTitle: seo[0], seoDescription: seo[1] } : l

export const ARTICLES: Article[] = [...BASE_ARTICLES, ...NEW_ARTICLES, ...BATCH_2026_12].map((a) => {
  const seo = SEO_META[a.slug]
  const rich = RICH_BODIES[a.slug]
  const fr = a.fr ?? FR_POSTS[a.slug]
  return {
    ...a,
    es: withSeo(rich ? { ...a.es, body: rich.es } : a.es, seo?.es)!,
    en: withSeo(rich ? { ...a.en, body: rich.en } : a.en, seo?.en)!,
    fr: withSeo(rich && fr ? { ...fr, body: rich.fr } : fr, seo?.fr),
  }
})

const toLocale = (l: Lang, locale: Locale) => ({
  title: l.title,
  excerpt: l.excerpt,
  focusKeyword: l.keyword,
  content: richText(l.body, locale),
  ...(l.seoTitle ? { meta: { title: l.seoTitle, description: l.seoDescription } } : {}),
  keyTakeaways: l.takeaways.map((text) => ({ text })),
  faq: l.faq.map(([question, answer]) => ({ question, answer })),
})

/** Categories added after the first seed (the initial seed only creates the five pillars). */
const EXTRA_CATEGORIES = [
  {
    slug: 'experiencia-profesional',
    order: 5,
    es: { title: 'Experiencia profesional', description: 'Historias en primera persona de mis roles en e-commerce, producto y CRM: qué construimos y qué aprendí.' },
    en: { title: 'Career stories', description: 'First-person stories from my roles in e-commerce, product and CRM: what we built and what I learned.' },
    fr: { title: 'Expérience professionnelle', description: 'Récits à la première personne de mes rôles en e-commerce, produit et CRM : ce que nous avons construit et ce que j’ai appris.' },
  },
  {
    slug: 'automatizacion-ia',
    order: 6,
    es: { title: 'Automatización con IA', description: 'Automatización de procesos con inteligencia artificial: n8n, Make, Zapier, agentes de IA, WhatsApp y facturas, con ejemplos para empresas en México.' },
    en: { title: 'AI automation', description: 'Business process automation with artificial intelligence: n8n, Make, Zapier, AI agents, WhatsApp and invoices, with practical examples.' },
    fr: { title: 'Automatisation avec l’IA', description: 'Automatisation des processus avec l’intelligence artificielle : n8n, Make, Zapier, agents IA, WhatsApp et factures, avec des exemples concrets.' },
  },
  {
    slug: 'marketing-automation-ia',
    order: 7,
    es: { title: 'Automatización de marketing con IA', description: 'Marketing automation con inteligencia artificial: flujos de correo y WhatsApp, lead scoring, nurturing, recompra y cómo medir ventas reales.' },
    en: { title: 'AI marketing automation', description: 'Marketing automation with artificial intelligence: email and WhatsApp flows, lead scoring, nurturing, repurchase and how to measure real sales.' },
    fr: { title: 'Automatisation marketing avec l’IA', description: 'Automatisation marketing avec l’intelligence artificielle : flux e-mail et WhatsApp, lead scoring, nurturing, réachat et mesure des ventes réelles.' },
  },
  {
    slug: 'viajes',
    order: 8,
    es: { title: 'Viajes y trabajo remoto', description: 'Guías para viajar y trabajar en remoto en México: coworkings, dónde hospedarse, comparativas de destinos y consejos prácticos para nómadas digitales.' },
    en: { title: 'Travel and remote work', description: 'Guides to travelling and working remotely in Mexico: coworking spaces, where to stay, destination comparisons and practical tips for digital nomads.' },
    fr: { title: 'Voyage et télétravail', description: 'Guides pour voyager et télétravailler au Mexique : coworkings, où loger, comparatifs de destinations et conseils pratiques pour nomades numériques.' },
  },
  {
    slug: 'quintana-roo',
    order: 9,
    es: { title: 'Tulum y Quintana Roo', description: 'Trabajar en remoto en Tulum, Playa del Carmen y Cancún: coworkings, zonas para hospedarse, qué pasó con Selina Tulum y comparativas para nómadas digitales.' },
    en: { title: 'Tulum and Quintana Roo', description: 'Remote work in Tulum, Playa del Carmen and Cancún: coworking spaces, where to stay, what happened to Selina Tulum and comparisons for digital nomads.' },
    fr: { title: 'Tulum et Quintana Roo', description: 'Télétravailler à Tulum, Playa del Carmen et Cancún : coworkings, où loger, ce qui est arrivé à Selina Tulum et comparatifs pour nomades numériques.' },
  },
  {
    slug: 'meetups-merida',
    order: 10,
    es: { title: 'Meetups WordPress Mérida', description: 'Los meetups de la comunidad WordPress Mérida que organicé de 2022 a 2026: agendas, temas, guías prácticas de WordPress y WooCommerce y cómo sumarte.' },
    en: { title: 'WordPress Mérida meetups', description: 'The WordPress Mérida community meetups I organised from 2022 to 2026: agendas, topics, practical WordPress and WooCommerce guides and how to join.' },
    fr: { title: 'Meetups WordPress Mérida', description: 'Les meetups de la communauté WordPress Mérida que j’ai organisés de 2022 à 2026 : programmes, thèmes, guides WordPress et WooCommerce et comment participer.' },
  },
]

/** Existing posts that also belong in a later category (added next to their first category, never replacing it). */
const CATEGORY_LINKS: Record<string, string[]> = {
  'tareas-que-puedes-automatizar-con-ia': ['automatizacion-ia'],
  'chatbot-vs-agente-de-ia': ['automatizacion-ia'],
  'agentes-de-voz-con-ia-para-negocios': ['automatizacion-ia'],
  'automatizar-crm-con-ia': ['automatizacion-ia', 'marketing-automation-ia'],
  'recuperar-carritos-abandonados-guia': ['marketing-automation-ia'],
  'segmentacion-rfm-clientes': ['marketing-automation-ia'],
  'prompts-para-equipos-de-ventas-y-atencion': ['marketing-automation-ia'],
  'selina-tulum-que-paso-y-alternativas': ['viajes'],
  'coworking-en-tulum': ['viajes'],
  'tulum-vs-playa-del-carmen-vs-merida-trabajo-remoto': ['viajes'],
  'donde-hospedarse-en-tulum-para-trabajar-remoto': ['viajes'],
}

export async function ensureCategoryLinks(payload: Payload): Promise<void> {
  const owner = await payload.find({ collection: 'users', where: { roles: { contains: 'owner' } }, limit: 1, depth: 0 })
  const user: any = owner.docs[0]
  if (!user) return
  if (!user.collection) user.collection = 'users'
  const cats = await payload.find({ collection: 'categories', limit: 50, depth: 0, pagination: false })
  const catId = new Map(cats.docs.map((c: any) => [c.slug, c.id]))
  let n = 0
  for (const [slug, extra] of Object.entries(CATEGORY_LINKS)) {
    const found = await payload.find({ collection: 'posts', where: { slug: { equals: slug } }, limit: 1, depth: 0, locale: 'es' })
    const post: any = found.docs[0]
    if (!post) continue
    const current: any[] = (post.categories || []).map((c: any) => (typeof c === 'object' ? c.id : c))
    const add = extra.map((c) => catId.get(c)).filter((id) => id && !current.includes(id))
    if (!add.length) continue
    await payload.update({
      collection: 'posts',
      id: post.id,
      locale: 'es',
      user,
      overrideAccess: true,
      data: { categories: [...current, ...add], ...(post._status === 'published' ? { _status: 'published' } : {}) } as any,
    })
    n++
  }
  if (n) payload.logger.info(`Seed: ${n} posts linked to extra categories`)
}

export async function ensureExtraCategories(payload: Payload): Promise<void> {
  for (const c of EXTRA_CATEGORIES) {
    const found = await payload.count({ collection: 'categories', where: { slug: { equals: c.slug } } })
    if (found.totalDocs > 0) continue
    const doc = await payload.create({ collection: 'categories', locale: 'es', data: { ...c.es, slug: c.slug, order: c.order } as any })
    await payload.update({ collection: 'categories', id: doc.id, locale: 'en', data: c.en as any })
    await payload.update({ collection: 'categories', id: doc.id, locale: 'fr', data: c.fr as any })
    payload.logger.info(`Seed: category ${c.slug} created`)
  }
}

export async function ensureStarterPosts(payload: Payload): Promise<void> {
  const cats = await payload.find({ collection: 'categories', limit: 50, depth: 0, pagination: false })
  const catId = new Map(cats.docs.map((c: any) => [c.slug, c.id]))
  const owner = await payload.find({ collection: 'users', where: { roles: { contains: 'owner' } }, limit: 1, depth: 0 })
  const user: any = owner.docs[0]
  // Act as the owner: without a user, the review hook would turn these into community drafts.
  if (!user) return
  const author = user.id
  if (!user.collection) user.collection = 'users'

  let created = 0
  for (const a of ARTICLES) {
    const exists = await payload.count({ collection: 'posts', where: { slug: { equals: a.slug } }, draft: true } as any)
    if (exists.totalDocs > 0) continue
    const category = catId.get(a.category)
    const doc: any = await payload.create({
      collection: 'posts',
      locale: 'es',
      draft: false,
      user,
      overrideAccess: true,
      data: {
        ...toLocale(a.es, 'es'),
        slug: a.slug,
        _status: 'published',
        publishedAt: a.date,
        source: 'owner',
        aiAssisted: true,
        ...(category ? { categories: [category] } : {}),
        author,
      } as any,
    })
    await payload.update({
      collection: 'posts',
      id: doc.id,
      locale: 'en',
      draft: false,
      user,
      overrideAccess: true,
      data: { ...toLocale(a.en, 'en'), _status: 'published' } as any,
    })
    if (a.fr)
      await payload.update({
        collection: 'posts',
        id: doc.id,
        locale: 'fr',
        draft: false,
        user,
        overrideAccess: true,
        data: { ...toLocale(a.fr, 'fr'), _status: 'published' } as any,
      })
    created++
  }
  if (created) payload.logger.info(`Seed: published ${created} starter article(s)`)
}

/** Spanish names for the About page skill groups (they were only filled in English). */
const SKILL_GROUPS_ES: Record<string, string> = {
  'Product & analysis': 'Producto y análisis',
  'SEO & AI search': 'SEO y búsqueda con IA',
  'E-commerce & CRM': 'E-commerce y CRM',
  'Systems & data': 'Sistemas y datos',
  AI: 'IA',
}

export async function repairSpanishSkillGroups(payload: Payload): Promise<void> {
  const es: any = await payload.findGlobal({ slug: 'about-page', locale: 'es', fallbackLocale: false, depth: 0 })
  const rows: any[] = es?.skills ?? []
  if (!rows.length || rows.every((r) => r.group)) return
  const en: any = await payload.findGlobal({ slug: 'about-page', locale: 'en', fallbackLocale: false, depth: 0 })
  const enRows: any[] = en?.skills ?? []
  const fixed = rows.map((r, i) => (r.group ? r : { ...r, group: SKILL_GROUPS_ES[enRows[i]?.group] ?? enRows[i]?.group ?? '' }))
  await payload.updateGlobal({ slug: 'about-page', locale: 'es', data: { skills: fixed } as any })
  payload.logger.info('Seed: filled Spanish skill group names')
}

/**
 * Feature images for the starter articles (photos from Unsplash, free licence), shipped in
 * public/covers/<slug>.jpg. Attached only to articles that still have no image, so an image
 * chosen in the admin is never replaced.
 */
export async function attachArticleCovers(payload: Payload): Promise<void> {
  const fs = await import('node:fs')
  const path = await import('node:path')
  const dir = path.resolve(process.cwd(), 'public/covers')
  const owner = await payload.find({ collection: 'users', where: { roles: { contains: 'owner' } }, limit: 1, depth: 0 })
  const user: any = owner.docs[0]
  // Act as the owner: without a user, the review hook would mark the articles as community posts.
  if (!user) return
  if (!user.collection) user.collection = 'users'
  let attached = 0
  for (const a of ARTICLES) {
    const file = path.join(dir, `${a.slug}.jpg`)
    if (!fs.existsSync(file)) continue
    const found = await payload.find({ collection: 'posts', where: { slug: { equals: a.slug } }, limit: 1, depth: 0, draft: true } as any)
    const post: any = found.docs[0]
    if (!post || post.heroImage) continue
    const media: any = await payload.create({
      collection: 'media',
      locale: 'es',
      data: { alt: a.es.title } as any,
      filePath: file,
      overrideAccess: true,
    } as any)
    await payload.update({ collection: 'media', id: media.id, locale: 'en', data: { alt: a.en.title } as any, overrideAccess: true })
    if (a.fr) await payload.update({ collection: 'media', id: media.id, locale: 'fr', data: { alt: a.fr.title } as any, overrideAccess: true })
    await payload.update({
      collection: 'posts',
      id: post.id,
      draft: false,
      user,
      overrideAccess: true,
      data: { heroImage: media.id, ...(post._status === 'published' ? { _status: 'published' } : {}) } as any,
    } as any)
    attached++
  }
  if (attached) payload.logger.info(`Seed: attached ${attached} article cover image(s)`)
}

/**
 * French translations of the articles: added once to posts that have no French version yet
 * (posts created before French existed). An article edited in French in the admin is left alone.
 */
export async function ensureFrenchPosts(payload: Payload): Promise<void> {
  const owner = await payload.find({ collection: 'users', where: { roles: { contains: 'owner' } }, limit: 1, depth: 0 })
  const user: any = owner.docs[0]
  if (!user) return
  if (!user.collection) user.collection = 'users'
  let added = 0
  for (const a of ARTICLES) {
    if (!a.fr) continue
    const found = await payload.find({ collection: 'posts', where: { slug: { equals: a.slug } }, limit: 1, depth: 0, draft: true } as any)
    const post: any = found.docs[0]
    if (!post) continue
    const fr: any = await payload.findByID({ collection: 'posts', id: post.id, locale: 'fr', fallbackLocale: false, depth: 0, draft: true } as any)
    if (fr?.title) continue
    await payload.update({
      collection: 'posts',
      id: post.id,
      locale: 'fr',
      draft: false,
      user,
      overrideAccess: true,
      data: { ...toLocale(a.fr, 'fr'), ...(post._status === 'published' ? { _status: 'published' } : {}) } as any,
    } as any)
    const media = typeof post.heroImage === 'object' ? post.heroImage?.id : post.heroImage
    if (media) await payload.update({ collection: 'media', id: media, locale: 'fr', data: { alt: a.fr.title } as any, overrideAccess: true })
    added++
  }
  if (added) payload.logger.info(`Seed: added French to ${added} article(s)`)
}

/**
 * Search titles and descriptions (the SEO tab) for every starter article and language. Written only
 * where the article's own SEO title is still empty or is an older seed title, so titles set in the admin are kept.
 */
export async function ensureSeoMeta(payload: Payload): Promise<void> {
  const owner = await payload.find({ collection: 'users', where: { roles: { contains: 'owner' } }, limit: 1, depth: 0 })
  const user: any = owner.docs[0]
  if (!user) return
  if (!user.collection) user.collection = 'users'
  let n = 0
  for (const a of ARTICLES) {
    const found = await payload.find({ collection: 'posts', where: { slug: { equals: a.slug } }, limit: 1, depth: 0, draft: true } as any)
    const post: any = found.docs[0]
    if (!post) continue
    for (const locale of ['es', 'en', 'fr'] as const) {
      const l = a[locale]
      if (!l?.seoTitle) continue
      const cur: any = await payload.findByID({ collection: 'posts', id: post.id, locale, fallbackLocale: false, depth: 0, draft: true } as any).catch(() => null)
      if (!cur?.title) continue
      const stored = cur.meta?.title
      if (stored && !SEO_META_PREVIOUS.includes(stored)) continue
      await payload.update({
        collection: 'posts',
        id: post.id,
        locale,
        draft: false,
        user,
        overrideAccess: true,
        data: { meta: { ...(cur.meta ?? {}), title: l.seoTitle, description: l.seoDescription }, ...(cur._status === 'published' ? { _status: 'published' } : {}) } as any,
      } as any)
      n++
    }
  }
  if (n) payload.logger.info(`Seed: search titles and descriptions set on ${n} article version(s)`)
}

/**
 * Recomputes the reading time from the Spanish body, counting text inside tables and callouts.
 * Written straight to the database so that updatedAt (and the sitemap lastmod) stays honest.
 */
export async function ensureReadingTime(payload: Payload): Promise<void> {
  const res = await payload.find({ collection: 'posts', locale: 'es', fallbackLocale: false, limit: 1000, depth: 0, pagination: false, select: { content: true, readingTime: true } } as any)
  let n = 0
  for (const p of res.docs as any[]) {
    if (!p.content) continue
    const mins = Math.max(1, Math.round(countWords(p.content) / 220))
    if (mins === p.readingTime) continue
    await payload.db.updateOne({ collection: 'posts', id: p.id, data: { readingTime: mins } } as any)
    n++
  }
  if (n) payload.logger.info(`Seed: reading time corrected on ${n} article(s)`)
}

/**
 * Upgrades posts that are still on their short starter body to the long rich body
 * (images, tables, callouts). A post whose body already holds blocks is left alone,
 * so later edits made in the admin are kept.
 */
export async function ensureRichPosts(payload: Payload): Promise<void> {
  const owner = await payload.find({ collection: 'users', where: { roles: { contains: 'owner' } }, limit: 1, depth: 0 })
  const user: any = owner.docs[0]
  if (!user) return
  if (!user.collection) user.collection = 'users'
  let n = 0
  for (const a of ARTICLES) {
    if (!RICH_BODIES[a.slug]) continue
    const found = await payload.find({ collection: 'posts', where: { slug: { equals: a.slug } }, limit: 1, depth: 0, locale: 'es' })
    const post: any = found.docs[0]
    if (!post) continue
    for (const [locale, l] of [['es', a.es], ['en', a.en], ['fr', a.fr]] as const) {
      if (!l) continue
      const cur: any = locale === 'es' ? post : await payload.findByID({ collection: 'posts', id: post.id, locale, depth: 0 })
      if (hasBlocks(cur?.content)) continue
      await payload.update({
        collection: 'posts',
        id: post.id,
        locale,
        user,
        overrideAccess: true,
        data: { content: richText(l.body, locale), ...(post._status === 'published' ? { _status: 'published' } : {}) } as any,
      })
      n++
    }
  }
  if (n) payload.logger.info(`Seed: ${n} article version(s) upgraded to rich bodies`)
}

/**
 * Replace a post's cover with public/covers/<slug>-v2.jpg once (attachArticleCovers never replaces a cover).
 * Used for the meetup posts, whose first covers were text cards that cropped badly on cards and heroes.
 */
const COVER_V2 = [
  'meetup-wordpress-merida-inicio-de-la-comunidad',
  'meetup-crea-tu-sitio-wordpress-en-60-minutos',
  'meetup-tienda-en-linea-wordpress-woocommerce',
  'meetup-negocio-en-linea-sin-inversion',
]
export async function replaceCoversV2(payload: Payload): Promise<void> {
  const fs = await import('node:fs')
  const path = await import('node:path')
  const owner = await payload.find({ collection: 'users', where: { roles: { contains: 'owner' } }, limit: 1, depth: 0 })
  const user: any = owner.docs[0]
  if (!user) return
  if (!user.collection) user.collection = 'users'
  let swapped = 0
  for (const slug of COVER_V2) {
    const file = path.resolve(process.cwd(), 'public/covers', `${slug}-v2.jpg`)
    if (!fs.existsSync(file)) continue
    const found = await payload.find({ collection: 'posts', where: { slug: { equals: slug } }, limit: 1, depth: 1, draft: true } as any)
    const post: any = found.docs[0]
    if (!post) continue
    if (typeof post.heroImage === 'object' && post.heroImage?.filename?.startsWith(`${slug}-v2`)) continue
    const a = ARTICLES.find((x) => x.slug === slug)
    const alt = (l: 'es' | 'en' | 'fr') => (a ? `Ilustración: ${a[l]?.title ?? a.es.title}` : 'Ilustración')
    const media: any = await payload.create({ collection: 'media', locale: 'es', data: { alt: alt('es') } as any, filePath: file, overrideAccess: true } as any)
    await payload.update({ collection: 'media', id: media.id, locale: 'en', data: { alt: a ? `Illustration: ${a.en.title}` : 'Illustration' } as any, overrideAccess: true })
    await payload.update({ collection: 'media', id: media.id, locale: 'fr', data: { alt: a?.fr ? `Illustration : ${a.fr.title}` : 'Illustration' } as any, overrideAccess: true })
    await payload.update({
      collection: 'posts',
      id: post.id,
      draft: false,
      user,
      overrideAccess: true,
      data: { heroImage: media.id, ...(post._status === 'published' ? { _status: 'published' } : {}) } as any,
    } as any)
    swapped++
  }
  if (swapped) payload.logger.info(`Seed: replaced ${swapped} cover(s) with v2 illustrations`)
}
