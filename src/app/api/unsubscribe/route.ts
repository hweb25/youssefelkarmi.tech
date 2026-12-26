import { getPayloadClient } from '@/lib/data'
import { validUnsubscribe } from '@/lib/mail'

const T = {
  es: { ask: '¿Darte de baja del boletín?', button: 'Sí, darme de baja', done: 'Listo. Ya no recibirás el boletín.', bad: 'Este enlace no es válido. Escríbeme desde la página de contacto y te doy de baja.' },
  en: { ask: 'Unsubscribe from the newsletter?', button: 'Yes, unsubscribe', done: 'Done. You will not get the newsletter any more.', bad: 'This link is not valid. Write to me from the contact page and I will remove you.' },
  fr: { ask: 'Vous désinscrire de la newsletter ?', button: 'Oui, me désinscrire', done: 'C’est fait. Vous ne recevrez plus la newsletter.', bad: 'Ce lien n’est pas valide. Écrivez-moi depuis la page de contact et je vous retirerai.' },
}

function read(req: Request) {
  const q = new URL(req.url).searchParams
  const email = (q.get('e') ?? '').toLowerCase()
  const l = q.get('l')
  const lang = l === 'en' || l === 'fr' ? l : 'es'
  return { ok: Boolean(email) && validUnsubscribe(email, q.get('t') ?? ''), email, lang, t: T[lang] } as const
}

const page = (lang: string, text: string, button?: string, status = 200) =>
  new Response(
    `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Youssef El Karmi</title><style>body{font:18px/1.5 system-ui,sans-serif;color:#111;background:#f4f3f1;display:grid;place-items:center;min-height:90vh;margin:0;padding:16px}main{background:#fff;padding:32px;border-radius:12px;max-width:440px}button{font:inherit;background:#111;color:#fff;border:0;border-radius:8px;padding:12px 20px;cursor:pointer}a{color:#111}</style></head><body><main><p>${text}</p>${button ? `<form method="post"><button>${button}</button></form>` : '<a href="/">youssefelkarmi.tech</a>'}</main></body></html>`,
    { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } },
  )

/** Only asks: mail scanners open links, so opening one must not unsubscribe anybody. */
export function GET(req: Request) {
  const { ok, lang, t } = read(req)
  return ok ? page(lang, t.ask, t.button) : page(lang, t.bad, undefined, 400)
}

export async function POST(req: Request) {
  const { ok, email, lang, t } = read(req)
  if (!ok) return page(lang, t.bad, undefined, 400)
  const payload = await getPayloadClient()
  await payload.update({ collection: 'subscribers', where: { email: { equals: email } }, data: { status: 'unsubscribed' } })
  return page(lang, t.done)
}
