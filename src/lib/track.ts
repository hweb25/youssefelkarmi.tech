export type SiteEvent = {
  /** GA4 event name, e.g. "generate_lead". */
  name: string
  method?: string
  link_text?: string
  link_url?: string
  content_name?: string
  metric_value?: number
  metric_rating?: string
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
    page_language: document.documentElement.lang.slice(0, 2),
  })
}
