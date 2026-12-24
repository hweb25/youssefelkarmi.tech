import type { Locale } from '../../lib/i18n'

import { RICH_BATCH_1 } from './batch1'

/** Long-form article bodies by slug; each replaces the starter body in all three languages. */
export const RICH_BODIES: Record<string, Record<Locale, string[]>> = { ...RICH_BATCH_1 }
