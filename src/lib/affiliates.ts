/**
 * Affiliate programmes. Articles link to /go/<key> (written "[label](aff:<key>)" in seed bodies), which
 * redirects to `url` once the owner adds their affiliate link, and to the brand's official site until then.
 * Changing a link here updates every article at once; no content migration needed.
 */
export type Affiliate = { name: string; url: string; fallback: string; category: 'viajes' | 'tecnologia' | 'herramientas' }

export const AFFILIATES: Record<string, Affiliate> = {
  booking: { name: 'Booking.com', url: '', fallback: 'https://www.booking.com/', category: 'viajes' },
  expedia: { name: 'Expedia', url: '', fallback: 'https://www.expedia.mx/', category: 'viajes' },
  getyourguide: { name: 'GetYourGuide', url: '', fallback: 'https://www.getyourguide.com/', category: 'viajes' },
  viator: { name: 'Viator', url: '', fallback: 'https://www.viator.com/', category: 'viajes' },
  civitatis: { name: 'Civitatis', url: '', fallback: 'https://www.civitatis.com/es/', category: 'viajes' },
  airalo: { name: 'Airalo', url: '', fallback: 'https://www.airalo.com/', category: 'viajes' },
  travelpayouts: { name: 'Travelpayouts', url: '', fallback: 'https://www.travelpayouts.com/', category: 'viajes' },
  amazon: { name: 'Amazon México', url: '', fallback: 'https://www.amazon.com.mx/', category: 'tecnologia' },
  mercadolibre: { name: 'Mercado Libre', url: '', fallback: 'https://www.mercadolibre.com.mx/', category: 'tecnologia' },
  hostinger: { name: 'Hostinger', url: '', fallback: 'https://www.hostinger.com/mx', category: 'herramientas' },
  shopify: { name: 'Shopify', url: '', fallback: 'https://www.shopify.com/mx', category: 'herramientas' },
  n8n: { name: 'n8n', url: '', fallback: 'https://n8n.io/', category: 'herramientas' },
  make: { name: 'Make', url: '', fallback: 'https://www.make.com/', category: 'herramientas' },
  semrush: { name: 'Semrush', url: '', fallback: 'https://www.semrush.com/', category: 'herramientas' },
  hubspot: { name: 'HubSpot', url: '', fallback: 'https://www.hubspot.es/', category: 'herramientas' },
  elementor: { name: 'Elementor', url: '', fallback: 'https://elementor.com/', category: 'herramientas' },
  notion: { name: 'Notion', url: '', fallback: 'https://www.notion.com/', category: 'herramientas' },
}

export const affiliateHref = (key: string) => {
  if (!AFFILIATES[key]) throw new Error(`Unknown affiliate: ${key}`)
  return `/go/${key}`
}
