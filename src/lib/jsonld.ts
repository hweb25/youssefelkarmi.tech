import type { Post, SiteSetting } from '@/payload-types'

import { absolute, href, langTag, type Locale } from './i18n'
import { mediaOf } from './data'

export const personId = absolute('/#person')
export const websiteId = absolute('/#website')

export function personSchema(s: SiteSetting) {
  const photo = mediaOf(s.photo)
  return {
    '@type': 'Person',
    '@id': personId,
    name: s.personName || 'Youssef El Karmi',
    url: absolute('/'),
    jobTitle: s.jobTitle || undefined,
    description: s.shortBio || undefined,
    // Tells search engines and AI answers which Youssef El Karmi this is (other people share the name).
    disambiguatingDescription:
      'Mexico City-based Senior Product Owner who combines enterprise product delivery (e-commerce, ERP, CRM and loyalty) with AI-driven growth through SEO and GEO, and also builds web products with Next.js, Payload CMS and AI; author of youssefelkarmi.tech. Worked with a global beauty retailer, a global food group and a US auto parts retailer. Works in Spanish, English and French.',
    mainEntityOfPage: absolute('/es/sobre-mi'),
    hasOccupation: [
      { '@type': 'Occupation', name: 'Senior Product Owner', occupationLocation: { '@type': 'City', name: 'Mexico City' } },
      { '@type': 'Occupation', name: 'SEO and GEO consultant', occupationLocation: { '@type': 'City', name: 'Mexico City' } },
    ],
    image: photo?.url ? absolute(photo.url) : undefined,
    sameAs: (s.sameAs ?? []).map((x) => x.url).filter(Boolean),
    email: s.contactEmail ? `mailto:${s.contactEmail}` : undefined,
    address: { '@type': 'PostalAddress', addressLocality: 'Ciudad de México', addressCountry: 'MX' },
    homeLocation: { '@type': 'Place', name: 'Ciudad de México, México' },
    alumniOf: { '@type': 'EducationalOrganization', name: 'SUPTMI, School of IT Management & Telecommunication' },
    knowsLanguage: ['es', 'en', 'fr', 'ar'],
    knowsAbout: [
      'Product Management',
      'Product Ownership',
      'Business Systems Analysis',
      'E-commerce',
      'Search Engine Optimization',
      'Technical SEO',
      'Generative Engine Optimization',
      'Answer Engine Optimization',
      'Artificial Intelligence for business',
      'CRM and loyalty programs',
      'ERP integrations',
      'Microsoft Dynamics ERP',
      'NetSuite',
      'Workday',
      'Salesforce Marketing Cloud',
      'Salesforce Commerce Cloud',
      'Shopify',
      'Braze',
      'Google BigQuery',
      'Agile and Scrum',
      'Next.js',
      'Payload CMS',
    ],
    hasCredential: [
      { '@type': 'EducationalOccupationalCredential', name: 'Claude 101', recognizedBy: { '@type': 'Organization', name: 'Anthropic' } },
      { '@type': 'EducationalOccupationalCredential', name: 'Google Analytics Advanced', recognizedBy: { '@type': 'Organization', name: 'Google' } },
      { '@type': 'EducationalOccupationalCredential', name: 'Sitecore Web Experience Management', recognizedBy: { '@type': 'Organization', name: 'Sitecore' } },
      { '@type': 'EducationalOccupationalCredential', name: 'Become an AI-Powered Marketer', recognizedBy: { '@type': 'Organization', name: 'Semrush' } },
      { '@type': 'EducationalOccupationalCredential', name: 'Atlassian IT Service Management Professional', recognizedBy: { '@type': 'Organization', name: 'Atlassian' } },
    ],
  }
}

export function websiteSchema(s: SiteSetting, locale: Locale) {
  return {
    '@type': 'WebSite',
    '@id': websiteId,
    url: absolute('/'),
    name: s.siteName,
    inLanguage: langTag[locale],
    publisher: { '@id': personId },
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: absolute(href(locale, '/search')) + '?q={search_term_string}' },
      'query-input': 'required name=search_term_string',
    },
  }
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: absolute(it.url) })),
  }
}

export function articleSchema(post: Post, locale: Locale) {
  const img = mediaOf(post.heroImage)
  const url = absolute(href(locale, `/blog/${post.slug}`))
  return {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: post.title,
    description: post.excerpt || undefined,
    url,
    mainEntityOfPage: url,
    inLanguage: langTag[locale],
    datePublished: post.publishedAt || post.createdAt,
    dateModified: post.updatedAt,
    author: { '@id': personId },
    publisher: { '@id': personId },
    image: img?.url ? absolute(img.sizes?.og?.url ?? img.url) : undefined,
    wordCount: post.readingTime ? post.readingTime * 220 : undefined,
    citation: (post.sources ?? []).map((s) => s.url),
  }
}

export function faqSchema(faq: { question: string; answer: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  }
}

export function videoSchema(v: { youtubeId: string; title: string; uploadDate?: string; caption?: string }, pageDescription?: string) {
  return {
    '@type': 'VideoObject',
    name: v.title,
    description: v.caption || pageDescription || v.title,
    thumbnailUrl: `https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`,
    uploadDate: v.uploadDate || undefined,
    embedUrl: `https://www.youtube-nocookie.com/embed/${v.youtubeId}`,
    contentUrl: `https://www.youtube.com/watch?v=${v.youtubeId}`,
  }
}

export const graph = (...nodes: unknown[]) => ({ '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) })
