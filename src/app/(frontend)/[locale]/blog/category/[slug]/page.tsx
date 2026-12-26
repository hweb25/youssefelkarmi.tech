import Link from 'next/link'
import { Fragment } from 'react'

import { Ad } from '@/components/Ad'
import { CategoryTabs } from '@/components/CategoryTabs'
import { ListHero } from '@/components/ListHero'
import { notFound } from 'next/navigation'

import { JsonLd, PostCard } from '@/components/ui'
import { getCategories, getCategory, getPosts } from '@/lib/data'
import { RELATED_CATEGORIES } from '@/lib/link-graph'
import { serviceForCategory, servicePath } from '@/lib/service-pages'
import { absolute, href, isLocale, langTag, t } from '@/lib/i18n'
import { breadcrumbSchema, graph } from '@/lib/jsonld'
import { PROJECTS_BY_CATEGORY } from '@/lib/projects'
import { scale } from '@/lib/scale'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 3600
export const dynamicParams = true
export function generateStaticParams() {
  return []
}

type Props = { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const cat = await getCategory(locale, slug)
  if (!cat) return {}
  const desc = cat.description ?? ''
  const extra = { es: 'Artículos prácticos de Youssef El Karmi con casos reales.', en: 'Practical articles by Youssef El Karmi with real cases.', fr: 'Articles pratiques de Youssef El Karmi avec des cas réels.' }[locale]
  // An empty hub is thin content: keep it out of the index until it has posts.
  const count = (await getPosts(locale, { limit: 1, category: cat.id })).totalDocs
  return buildMetadata({
    locale,
    path: `/blog/category/${slug}`,
    title: `${cat.title}: ${t(locale).categoryMetaSuffix} | Youssef El Karmi`,
    // The generic sentence only fills short descriptions; long ones stay whole instead of being cut.
    description: desc.length >= 110 ? desc : [desc, extra].filter(Boolean).join(' '),
    noindex: count === 0,
  })
}

/** The pillar guide of each hub, shown first as "start here" (internal link to the strongest page of the cluster). */
const PILLAR: Record<string, string> = {
  'seo-geo': 'seo-en-mexico-guia-para-empresas',
  'automatizacion-ia': 'automatizacion-de-procesos-con-ia',
  'marketing-automation-ia': 'automatizacion-de-marketing-con-ia',
  'ia-para-negocios': 'casos-de-uso-de-ia-para-negocios',
  'crm-lealtad': 'crm-omnicanal-unificar-datos-de-clientes',
  'product-management': 'que-hace-un-product-owner',
  ecommerce: 'ia-en-ecommerce-de-punta-a-punta',
  viajes: 'tulum-vs-playa-del-carmen-vs-merida-trabajo-remoto',
  'quintana-roo': 'coworking-en-tulum',
  'meetups-merida': 'meetup-wordpress-merida-inicio-de-la-comunidad',
}

/** Category = pillar hub that links to every cluster post in the topic. */
export default async function CategoryPage({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()
  const cat = await getCategory(locale, slug)
  if (!cat) notFound()
  const d = t(locale)
  const posts = await getPosts(locale, { limit: 100, category: cat.id })
  const projects = PROJECTS_BY_CATEGORY[slug] ?? []
  const pillar = posts.docs.find((p) => p.slug === PILLAR[slug])
  const crumbs = [
    { name: d.home, url: href(locale, '/') },
    { name: d.blogTitle, url: href(locale, '/blog') },
    { name: cat.title, url: href(locale, `/blog/category/${slug}`) },
  ]
  const allCats = await getCategories(locale)
  const nearCats = (RELATED_CATEGORIES[slug] ?? []).map((sl) => allCats.find((c) => c.slug === sl)).filter((c): c is NonNullable<typeof c> => !!c)
  const svc = serviceForCategory(slug)
  const count = { es: `${posts.totalDocs} artículos`, en: `${posts.totalDocs} articles`, fr: `${posts.totalDocs} articles` }[locale]
  return (
    <>
      <ListHero crumbs={crumbs} title={cat.title} intro={cat.description} images={posts.docs.slice(0, 4).map((p) => p.heroImage)} facts={[count]}>
        {pillar ? (
          <p className="cat-pillar">
            <strong>{{ es: 'Empieza aquí:', en: 'Start here:', fr: 'Commencez ici :' }[locale]}</strong>{' '}
            <Link href={href(locale, `/blog/${pillar.slug}`)}>{pillar.title}</Link>
          </p>
        ) : null}
      </ListHero>
    <div className="wrap">
      <CategoryTabs locale={locale} current={slug} />
      {projects.length ? (
        <section className="projects" aria-labelledby="projects-title">
          <h2 id="projects-title">{{ es: 'Proyectos en los que he trabajado', en: "Projects I've worked on", fr: 'Projets sur lesquels j’ai travaillé' }[locale]}</h2>
          <ul className="projects__list">
            {projects.map((pr) => (
              <li key={pr.name.en} className="project">
                <h3>
                  {pr.name[locale]}
                  {pr.scale ? scale(pr.scale, locale) : ''}
                </h3>
                <p className="project__role">{pr.role[locale]}</p>
                <p className="project__note">{pr.note[locale]}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {posts.docs.length ? (
        <section aria-labelledby="posts-h">
        <h2 id="posts-h" className="sr-only">{{ es: 'Artículos', en: 'Articles', fr: 'Articles' }[locale]}</h2>
        <div className="grid">
          {posts.docs.map((p, i) => (
            <Fragment key={p.id}>
              {i === 7 ? <Ad position="listMiddle" locale={locale} /> : null}
              <PostCard post={p} locale={locale} d={d} priority={i < 2} />
            </Fragment>
          ))}
        </div>
        {posts.docs.length >= 3 ? <Ad position="listBottom" locale={locale} /> : null}
        </section>
      ) : (
        <p className="empty">{d.noPosts}</p>
      )}
      {nearCats.length || svc ? (
        <section className="near-topics" aria-labelledby="near-h">
          <h2 id="near-h">{{ es: 'Temas relacionados', en: 'Related topics', fr: 'Sujets liés' }[locale]}</h2>
          <ul className="near-topics__list">
            {nearCats.map((c) => (
              <li key={c.id}>
                <Link href={href(locale, `/blog/category/${c.slug}`)}>
                  <strong>{c.title}</strong>
                  {c.description ? <span>{c.description}</span> : null}
                </Link>
              </li>
            ))}
            {svc ? (
              <li className="near-topics__svc">
                <Link href={href(locale, servicePath(locale, svc))}>
                  <strong>{svc.copy[locale].title}</strong>
                  <span>{svc.copy[locale].metaDescription}</span>
                </Link>
              </li>
            ) : null}
          </ul>
        </section>
      ) : null}
      <JsonLd
        data={graph(breadcrumbSchema(crumbs), {
          '@type': 'CollectionPage',
          '@id': `${absolute(href(locale, `/blog/category/${slug}`))}#collection`,
          url: absolute(href(locale, `/blog/category/${slug}`)),
          name: cat.title,
          description: cat.description,
          inLanguage: langTag[locale],
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: posts.docs.length,
            itemListElement: posts.docs.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: absolute(href(locale, `/blog/${p.slug}`)), name: p.title })),
          },
        })}
      />
    </div>
    </>
  )
}
