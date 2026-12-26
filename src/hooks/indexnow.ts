import type { CollectionAfterChangeHook } from 'payload'

import { absolute, href, locales, siteUrl } from '../lib/i18n'

/** Public by design: search engines check it at /<key>.txt to confirm the site sent the notice. */
const KEY = 'b396c8fddd68404988fb92e18f8d09d3'

/** Tells Bing and the other IndexNow search engines (not Google) that a published post is new or changed. */
export const pingIndexNow: CollectionAfterChangeHook = ({ doc }) => {
  if (doc?._status !== 'published' || !doc.slug || siteUrl !== 'https://youssefelkarmi.tech' || process.env.NOINDEX === 'true') return doc
  // Not awaited: a slow search engine must never hold up saving a post.
  void fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: 'youssefelkarmi.tech', key: KEY, urlList: locales.map((l) => absolute(href(l, `/blog/${doc.slug}`))) }),
    signal: AbortSignal.timeout(10_000),
  }).catch(() => undefined)
  return doc
}
