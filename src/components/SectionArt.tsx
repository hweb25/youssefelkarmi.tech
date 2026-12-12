export type ArtKind = 'experience' | 'services' | 'contact' | 'blog' | 'product' | 'seo' | 'ecommerce' | 'web' | 'shop'

/** Section photo for page headers (Unsplash, free licence), shipped in public/art/<kind>.jpg. */
const PHOTO_ALT: Record<ArtKind, { es: string; en: string }> = {
  experience: { es: 'Equipo trabajando con laptops en una mesa', en: 'A team working on laptops around a table' },
  services: { es: 'Equipo en una oficina abierta', en: 'A team in an open-plan office' },
  contact: { es: 'Dos personas conversando frente a una laptop', en: 'Two people talking in front of a laptop' },
  blog: { es: 'Escritorio con bocetos, notas y un teléfono', en: 'A desk with sketches, notes and a phone' },
  product: { es: 'Reunión de producto con laptops', en: 'A product meeting with laptops' },
  seo: { es: 'Laptop con un panel de analítica', en: 'A laptop showing an analytics dashboard' },
  ecommerce: { es: 'Interior de una tienda de ropa', en: 'Inside a clothing store' },
  web: { es: 'Persona escribiendo en un teclado', en: 'Someone typing on a keyboard' },
  shop: { es: 'Teléfono con una tienda en línea abierta', en: 'A phone with an online store open' },
}

export function SectionArt({ kind, locale }: { kind: ArtKind; locale: 'es' | 'en' }) {
  return (
    <div className="portrait portrait--about art art--photo">
      <div className="portrait__img art__frame">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/art/${kind}.jpg`} alt={PHOTO_ALT[kind][locale]} width={1000} height={1100} fetchPriority="high" decoding="async" />
      </div>
    </div>
  )
}
