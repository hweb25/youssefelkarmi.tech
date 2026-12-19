import type { Article } from '../posts'
import { AI } from './ai'
import { CRM } from './crm'
import { ECOM } from './ecommerce'
import { PM } from './pm'
import { SEO } from './seo'

/** December 2026 batch: 21 trilingual articles in topic clusters around queries that already get impressions. */
export const BATCH_2026_12: Article[] = [...CRM, ...AI, ...SEO, ...ECOM, ...PM]
