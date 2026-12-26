export type SiteEvent = {
  /** GA4 event name, e.g. "generate_lead". */
  name: string
  method?: string
  link_text?: string
  link_url?: string
  content_name?: string
  /** For leads: the reason picked in the contact form. */
  lead_type?: string
  metric_value?: number
  metric_rating?: string
}

/** What kind of page an address is, the same in the three languages, so reports can compare them. */
export function pageType(path: string): string {
  const [, , section, slug] = path.split('/')
  if (!section) return 'home'
  if (section === 'blog') return !slug ? 'blog_list' : slug === 'category' ? 'blog_category' : 'article'
  const types: Record<string, string> = {
    services: 'service', servicios: 'service', contact: 'contact', contacto: 'contact', shop: 'shop', tienda: 'shop', boutique: 'shop',
    portfolio: 'portfolio', portafolio: 'portfolio', about: 'about', 'sobre-mi': 'about', 'a-propos': 'about',
    experience: 'experience', experiencia: 'experience', parcours: 'experience', search: 'search', buscar: 'search', recherche: 'search',
  }
  return types[section] ?? 'other'
}

/**
 * Sends an event to Google Tag Manager (one "site_event" trigger there forwards it to GA4).
 * Does nothing until the visitor has accepted cookies, and never receives what people type in forms.
 */
export function track({ name, ...p }: SiteEvent) {
  const w = window as unknown as { __ga?: boolean; dataLayer?: unknown[] }
  if (!w.__ga || !w.dataLayer) return
  w.dataLayer.push({
    event: 'site_event',
    event_name: name,
    // Tag Manager remembers old values, so every field is set on every event.
    method: p.method,
    link_text: p.link_text,
    link_url: p.link_url,
    content_name: p.content_name,
    metric_value: p.metric_value,
    metric_rating: p.metric_rating,
    lead_type: p.lead_type,
    page_type: document.querySelector('.nf') ? 'not_found' : pageType(location.pathname),
    page_language: document.documentElement.lang.slice(0, 2),
  })
}
