import { notFound, permanentRedirect } from 'next/navigation'

import { Rich } from '@/components/Rich'
import { Breadcrumbs, JsonLd, SectionHead } from '@/components/ui'
import { adsClient } from '@/lib/ads'
import { findRedirect, getPage, getSettings } from '@/lib/data'
import { formatDate, href, isLocale, t } from '@/lib/i18n'
import { breadcrumbSchema, graph } from '@/lib/jsonld'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 3600
export const dynamicParams = true
export function generateStaticParams() {
  return []
}

/** Added to the cookie and privacy pages only while ads are on, so the text always matches the site. */
const ADS_NOTICE = {
  es: ['Publicidad', 'El blog muestra anuncios de Google AdSense, solo si los aceptas en el aviso de cookies. Google y sus socios usan cookies (por ejemplo __gads y __gpi) e identificadores del navegador para mostrar anuncios según tus visitas a este y otros sitios, limitar cuántas veces ves un anuncio y medir resultados. Puedes retirar tu permiso en «Preferencias de cookies» al pie de cada página.', 'Desactivar los anuncios personalizados de Google', 'Cómo usa Google estos datos'],
  en: ['Advertising', 'The blog shows Google AdSense ads, only if you accept them on the cookie notice. Google and its partners use cookies (such as __gads and __gpi) and browser identifiers to show ads based on your visits to this and other sites, limit how often you see an ad and measure results. You can withdraw permission under “Cookie settings” at the bottom of every page.', 'Turn off personalised Google ads', 'How Google uses this data'],
  fr: ['Publicité', 'Le blog affiche des annonces Google AdSense, uniquement si vous les acceptez dans le bandeau cookies. Google et ses partenaires utilisent des cookies (par exemple __gads et __gpi) et des identifiants du navigateur pour afficher des annonces selon vos visites sur ce site et d’autres, limiter leur répétition et mesurer les résultats. Vous pouvez retirer votre accord dans « Préférences de cookies » en bas de chaque page.', 'Désactiver les annonces Google personnalisées', 'Comment Google utilise ces données'],
} as const

/** Search descriptions for the legal pages, used when the page has no intro or SEO text of its own. */
const LEGAL_META: Record<string, Record<'es' | 'en' | 'fr', string>> = {
  'politica-de-cookies': {
    es: 'Qué cookies usa youssefelkarmi.tech, para qué sirve cada una y cómo aceptarlas, rechazarlas o cambiar tu elección cuando quieras.',
    en: 'Which cookies youssefelkarmi.tech uses, what each one is for, and how to accept them, refuse them or change your choice at any time.',
    fr: 'Quels cookies utilise youssefelkarmi.tech, à quoi sert chacun, et comment les accepter, les refuser ou modifier votre choix à tout moment.',
  },
  'aviso-de-privacidad': {
    es: 'Qué datos personales recoge youssefelkarmi.tech, para qué se usan y cómo pedir acceso, corrección o eliminación de los tuyos.',
    en: 'What personal data youssefelkarmi.tech collects, what it is used for, and how to ask for access, correction or deletion of yours.',
    fr: 'Quelles données personnelles youssefelkarmi.tech recueille, à quoi elles servent et comment demander l’accès, la correction ou la suppression.',
  },
  'terminos-de-uso': {
    es: 'Condiciones para usar youssefelkarmi.tech: contenido, propiedad intelectual, enlaces externos, asistente de chat y ley aplicable.',
    en: 'Terms for using youssefelkarmi.tech: content, intellectual property, external links, chat assistant and governing law.',
    fr: 'Conditions d’utilisation de youssefelkarmi.tech : contenu, propriété intellectuelle, liens externes, assistant et droit applicable.',
  },
  'politica-de-reembolsos': {
    es: 'Cómo funcionan los reembolsos de los cursos y productos digitales de youssefelkarmi.tech y cómo solicitar uno.',
    en: 'How refunds work for courses and digital products from youssefelkarmi.tech, and how to request one.',
    fr: 'Comment fonctionnent les remboursements des cours et produits numériques de youssefelkarmi.tech et comment en demander un.',
  },
}

type Props = { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const page = await getPage(locale, slug)
  if (!page) return {}
  return buildMetadata({ locale, path: `/${slug}`, title: page.title, description: page.intro || LEGAL_META[slug]?.[locale], meta: page.meta })
}

export default async function GenericPage({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()
  const page = await getPage(locale, slug)
  if (!page) {
    const to = await findRedirect(`/${locale}/${slug}`)
    if (to) permanentRedirect(to)
    notFound()
  }
  const d = t(locale)
  const adsNotice = ['politica-de-cookies', 'aviso-de-privacidad'].includes(slug) && adsClient(await getSettings(locale)) ? ADS_NOTICE[locale] : null
  const crumbs = [
    { name: d.home, url: href(locale, '/') },
    { name: page.title, url: href(locale, `/${slug}`) },
  ]
  return (
    <div className="wrap" style={{ maxWidth: 860 }}>
      <div className="page-head">
        <Breadcrumbs items={crumbs} />
        <SectionHead as="h1" title={page.title} intro={page.intro} />
        <p className="meta">
          {d.updated} {formatDate(page.updatedAt, locale)}
        </p>
      </div>
      <Rich locale={locale} data={page.content} />
      {adsNotice ? (
        <section className="prose">
          <h2>{adsNotice[0]}</h2>
          <p>{adsNotice[1]}</p>
          <p>
            <a href="https://myadcenter.google.com/" target="_blank" rel="noopener">{adsNotice[2]}</a>
            {' · '}
            <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">{adsNotice[3]}</a>
          </p>
        </section>
      ) : null}
      <JsonLd data={graph(breadcrumbSchema(crumbs))} />
    </div>
  )
}
