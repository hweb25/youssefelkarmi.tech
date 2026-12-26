import type { Locale } from '../../lib/i18n'

import { RICH_BATCH_1 } from './batch1'
import { RICH_BATCH_2 } from './batch2'
import { RICH_BATCH_3 } from './batch3'
import { RICH_BATCH_4 } from './batch4'
import { RICH_BATCH_5 } from './batch5'
import { RICH_BATCH_6 } from './batch6'
import { RICH_BATCH_7 } from './batch7'
import { RICH_BATCH_8 } from './batch8'
import { RICH_BATCH_9 } from './batch9'

/** Long-form article bodies by slug; each replaces the starter body in all three languages. */
export const RICH_BODIES: Record<string, Record<Locale, string[]>> = {
  ...RICH_BATCH_1,
  ...RICH_BATCH_2,
  ...RICH_BATCH_3,
  ...RICH_BATCH_4,
  ...RICH_BATCH_5,
  ...RICH_BATCH_6,
  ...RICH_BATCH_7,
  ...RICH_BATCH_8,
  ...RICH_BATCH_9,
}
