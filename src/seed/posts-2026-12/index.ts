import type { Article } from '../posts'
import { AI } from './ai'
import { AUTOMATIZACION } from './automatizacion'
import { VIAJES } from './viajes'
import { MEETUPS } from './meetups'
import { CLIENTES } from './clientes'
import { CRM } from './crm'
import { ECOM } from './ecommerce'
import { EXPERIENCIA } from './experiencia'
import { IA27 } from './ia2027'
import { PLAN } from './plan2027'
import { PM } from './pm'
import { PRODUCTO } from './producto'
import { SEO } from './seo'
import { SEO27 } from './seo2027'
import { VENTAS } from './ventas'

/** December 2026 batches: trilingual articles in topic clusters (queries with impressions, then 2027 planning searches). */
export const BATCH_2026_12: Article[] = [
  ...CRM, ...AI, ...SEO, ...ECOM, ...PM,
  ...PLAN, ...VENTAS, ...CLIENTES, ...IA27, ...SEO27, ...PRODUCTO,
  ...EXPERIENCIA, ...AUTOMATIZACION, ...VIAJES, ...MEETUPS,
]
