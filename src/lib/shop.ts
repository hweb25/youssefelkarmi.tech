import type { Locale } from '@/lib/i18n'

type L = Record<Locale, string>

export type ShopProduct = {
  slug: string // also the photo: /shop/<slug>.jpg
  name: string
  specs: L[]
}

export type ShopCategory = {
  slug: string
  title: L
  text: L
  products: ShopProduct[]
}

const s = (es: string, en: string, fr: string): L => ({ es, en, fr })

/** Physical products on sale. No prices online: each product links to a quote request. */
export const SHOP: ShopCategory[] = [
  {
    slug: 'laptops',
    title: s('Laptops', 'Laptops', 'Ordinateurs portables'),
    text: s('Para trabajar, crear y viajar ligero.', 'For work, creating and travelling light.', 'Pour travailler, créer et voyager léger.'),
    products: [
      { slug: 'macbook-air-13-m3', name: 'MacBook Air 13″ M3', specs: [s('Chip Apple M3', 'Apple M3 chip', 'Puce Apple M3'), s('Pantalla de 13,6″', '13.6″ display', 'Écran 13,6″'), s('Hasta 18 h de batería', 'Up to 18 h battery', 'Jusqu’à 18 h d’autonomie')] },
      { slug: 'macbook-pro-14-m4', name: 'MacBook Pro 14″ M4', specs: [s('Chip Apple M4', 'Apple M4 chip', 'Puce Apple M4'), s('Pantalla Liquid Retina XDR', 'Liquid Retina XDR display', 'Écran Liquid Retina XDR'), s('Hasta 24 h de batería', 'Up to 24 h battery', 'Jusqu’à 24 h d’autonomie')] },
      { slug: 'dell-xps-13', name: 'Dell XPS 13', specs: [s('Intel Core Ultra', 'Intel Core Ultra', 'Intel Core Ultra'), s('Pantalla de 13,4″', '13.4″ display', 'Écran 13,4″'), s('Ultraligera, aluminio', 'Ultralight aluminium', 'Ultralégère, aluminium')] },
    ],
  },
  {
    slug: 'drones',
    title: s('Drones', 'Drones', 'Drones'),
    text: s('Video aéreo en 4K, fácil de volar.', 'Aerial 4K video, easy to fly.', 'Vidéo aérienne 4K, facile à piloter.'),
    products: [
      { slug: 'dji-mini-4-pro', name: 'DJI Mini 4 Pro', specs: [s('Menos de 249 g', 'Under 249 g', 'Moins de 249 g'), s('Video 4K/60 HDR', '4K/60 HDR video', 'Vidéo 4K/60 HDR'), s('Detección de obstáculos 360°', '360° obstacle sensing', 'Détection d’obstacles 360°')] },
      { slug: 'dji-air-3', name: 'DJI Air 3', specs: [s('Doble cámara: gran angular y tele 3x', 'Dual camera: wide and 3x tele', 'Double caméra : grand-angle et télé 3x'), s('Hasta 46 min de vuelo', 'Up to 46 min flight', 'Jusqu’à 46 min de vol'), s('Video 4K/100', '4K/100 video', 'Vidéo 4K/100')] },
      { slug: 'dji-mavic-3-pro', name: 'DJI Mavic 3 Pro', specs: [s('Triple cámara Hasselblad', 'Hasselblad triple camera', 'Triple caméra Hasselblad'), s('Hasta 43 min de vuelo', 'Up to 43 min flight', 'Jusqu’à 43 min de vol'), s('Video 5,1K', '5.1K video', 'Vidéo 5,1K')] },
    ],
  },
  {
    slug: 'camaras-canon',
    title: s('Cámaras Canon', 'Canon cameras', 'Appareils photo Canon'),
    text: s('Réflex para empezar o dar el siguiente paso.', 'DSLRs to start out or step up.', 'Reflex pour débuter ou passer au niveau supérieur.'),
    products: [
      { slug: 'canon-eos-90d', name: 'Canon EOS 90D', specs: [s('Sensor APS-C de 32,5 MP', '32.5 MP APS-C sensor', 'Capteur APS-C 32,5 Mpx'), s('Video 4K', '4K video', 'Vidéo 4K'), s('Ráfaga de 10 fps', '10 fps burst', 'Rafale 10 i/s')] },
      { slug: 'canon-eos-rebel-t8i', name: 'Canon EOS Rebel T8i (850D)', specs: [s('Sensor de 24,1 MP', '24.1 MP sensor', 'Capteur 24,1 Mpx'), s('Video 4K', '4K video', 'Vidéo 4K'), s('Pantalla abatible táctil', 'Vari-angle touchscreen', 'Écran orientable tactile')] },
      { slug: 'canon-eos-2000d', name: 'Canon EOS 2000D (Rebel T7)', specs: [s('Sensor de 24,1 MP', '24.1 MP sensor', 'Capteur 24,1 Mpx'), s('Wi-Fi y NFC', 'Wi-Fi and NFC', 'Wi-Fi et NFC'), s('Ideal para empezar', 'Ideal for beginners', 'Idéal pour débuter')] },
    ],
  },
  {
    slug: 'accesorios',
    title: s('Accesorios', 'Accessories', 'Accessoires'),
    text: s('Lo que completa tu equipo.', 'What completes your kit.', 'Ce qui complète votre équipement.'),
    products: [
      { slug: 'sigma-18-35-art-canon', name: 'Sigma 18-35mm f/1.8 Art', specs: [s('Montura Canon EF', 'Canon EF mount', 'Monture Canon EF'), s('Apertura f/1.8 constante', 'Constant f/1.8 aperture', 'Ouverture f/1,8 constante'), s('Para cámaras APS-C', 'For APS-C cameras', 'Pour appareils APS-C')] },
      { slug: 'audifonos-cancelacion-ruido', name: 'Audífonos inalámbricos', specs: [s('Bluetooth', 'Bluetooth', 'Bluetooth'), s('Cancelación activa de ruido', 'Active noise cancelling', 'Réduction de bruit active'), s('Plegables, con estuche', 'Foldable, with case', 'Pliables, avec étui')] },
      { slug: 'teclado-mecanico', name: 'Teclado mecánico', specs: [s('Switches mecánicos', 'Mechanical switches', 'Switchs mécaniques'), s('Retroiluminación', 'Backlit keys', 'Rétroéclairage'), s('USB-C y Bluetooth', 'USB-C and Bluetooth', 'USB-C et Bluetooth')] },
    ],
  },
]

/** Generic accessory names are translated; model names stay as they are. */
const GENERIC: Record<string, L> = {
  'audifonos-cancelacion-ruido': s('Audífonos inalámbricos', 'Wireless headphones', 'Casque sans fil'),
  'teclado-mecanico': s('Teclado mecánico', 'Mechanical keyboard', 'Clavier mécanique'),
}
export const productName = (p: ShopProduct, locale: Locale) => GENERIC[p.slug]?.[locale] ?? p.name
