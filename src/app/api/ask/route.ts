import Anthropic from '@anthropic-ai/sdk'

import { system } from '@/lib/assistant'
import { getPayloadClient } from '@/lib/data'
import { adminUrl, autoReply, notifyOwner } from '@/lib/mail'
import { isLocale, type Locale } from '@/lib/i18n'

/**
 * "Ask me" chat: answers questions about Youssef's professional work only.
 * The model only sees public facts already on the site, so it cannot leak anything else,
 * and the system prompt makes it decline personal, financial and private questions.
 */
export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const MAX_TURNS = 12
const MAX_CHARS = 800
const LIMIT = 20 // questions per visitor per hour
const hits = new Map<string, number[]>()

function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > LIMIT
}

type Turn = { role: 'user' | 'assistant'; content: string }

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) return Response.json({ error: 'unavailable' }, { status: 503 })
  const ip = (req.headers.get('x-real-ip') || req.headers.get('x-forwarded-for')?.split(',')[0] || 'anon').trim()
  if (rateLimited(ip)) return Response.json({ error: 'rate' }, { status: 429 })

  let body: { locale?: string; messages?: Turn[] }
  try {
    body = await req.json()
  } catch {
    return Response.json({ error: 'bad' }, { status: 400 })
  }
  const locale: Locale = body.locale && isLocale(body.locale) ? body.locale : 'es'
  const messages = (Array.isArray(body.messages) ? body.messages : [])
    .filter((m) => (m?.role === 'user' || m?.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-MAX_TURNS)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }))
  if (!messages.length || messages[messages.length - 1].role !== 'user') return Response.json({ error: 'bad' }, { status: 400 })
  while (messages[0]?.role !== 'user') messages.shift()

  const payload = await getPayloadClient()
  const settings = await payload.findGlobal({ slug: 'site-settings' }).catch(() => null)
  const bookingUrl = settings?.bookingUrl || null
  const extra = `

CRM and booking:
- If the visitor wants to hire Youssef, get a quote, book a call or be contacted, ask for their name and email (and what they need) and then call save_contact. Only call it with an email the visitor typed themselves, and only once per conversation. After it succeeds, tell them Youssef will reply by email.
- ${bookingUrl ? `To book a call, share this link, where they pick a time that goes straight into Youssef's calendar: ${bookingUrl}` : `There is no online calendar yet: after save_contact, say Youssef will propose times by email.`}`

  const tools: Anthropic.Beta.BetaTool[] = [
    {
      name: 'save_contact',
      description: 'Saves the visitor as a lead in Youssef\'s CRM and notifies him, so he can reply by email. Use when the visitor has given a name and email and wants to be contacted, hire him or book a call.',
      strict: true,
      input_schema: {
        type: 'object',
        additionalProperties: false,
        required: ['name', 'email', 'need', 'wants_call'],
        properties: {
          name: { type: 'string', description: 'Visitor name as they typed it' },
          email: { type: 'string', description: 'Visitor email exactly as they typed it' },
          need: { type: 'string', description: 'One or two sentences on what they need' },
          wants_call: { type: 'boolean', description: 'True if they want a call or meeting' },
        },
      },
    },
  ]

  const client = new Anthropic()
  const convo: Anthropic.Beta.BetaMessageParam[] = messages.map((m) => ({ role: m.role, content: m.content }))
  let saved = false
  try {
    for (let step = 0; step < 3; step++) {
      const res = await client.beta.messages.create({
        model: 'claude-opus-5-5',
        max_tokens: 2000,
        output_config: { effort: 'low' },
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default',
        system: system(locale) + extra,
        tools,
        messages: convo,
      })
      if (res.stop_reason === 'tool_use') {
        convo.push({ role: 'assistant', content: res.content })
        const results: Anthropic.Beta.BetaToolResultBlockParam[] = []
        for (const block of res.content) {
          if (block.type !== 'tool_use') continue
          const out = await saveContact(block.input, saved, locale, messages, ip)
          if (out.ok) saved = true
          results.push({ type: 'tool_result', tool_use_id: block.id, content: out.text, is_error: !out.ok })
        }
        convo.push({ role: 'user', content: results })
        continue
      }
      const text = res.content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join('').trim()
      if (res.stop_reason === 'refusal' || !text) {
        return Response.json({
          reply: locale === 'fr' ? 'Je ne peux pas vous aider sur ce point, mais je réponds volontiers sur les services et l’expérience de Youssef.' : locale === 'es' ? 'No puedo ayudar con eso, pero con gusto respondo sobre los servicios y la experiencia de Youssef.' : "I can't help with that, but I'm happy to answer about Youssef's services and experience.",
        })
      }
      return Response.json({ reply: text, lead: saved })
    }
    return Response.json({ error: 'failed' }, { status: 502 })
  } catch (err) {
    if (err instanceof Anthropic.RateLimitError) return Response.json({ error: 'busy' }, { status: 503 })
    if (err instanceof Anthropic.APIError) console.error('ask: API error', err.status, err.message)
    else console.error('ask: failed', err)
    return Response.json({ error: 'failed' }, { status: 502 })
  }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const saves = new Map<string, number[]>()

/** Runs the save_contact tool: validates the input, creates the lead and emails the owner. */
async function saveContact(input: unknown, already: boolean, locale: Locale, transcript: Turn[], ip: string) {
  if (already) return { ok: false, text: 'Already saved in this conversation.' }
  const i = (input ?? {}) as { name?: unknown; email?: unknown; need?: unknown; wants_call?: unknown }
  const name = String(i.name ?? '').trim().slice(0, 120)
  const email = String(i.email ?? '').trim().toLowerCase().slice(0, 200)
  const need = String(i.need ?? '').trim().slice(0, 2000)
  if (!name || !EMAIL_RE.test(email)) return { ok: false, text: 'Missing name or a valid email: ask the visitor for it.' }
  // The email must appear in what the visitor wrote, so the model cannot make one up.
  if (!transcript.some((m) => m.role === 'user' && m.content.toLowerCase().includes(email))) {
    return { ok: false, text: 'That email does not appear in the visitor messages: ask them to type it.' }
  }
  const today = (saves.get(ip) ?? []).filter((t) => Date.now() - t < 86_400_000)
  if (today.length >= 3) return { ok: false, text: 'Too many contacts saved from this visitor today.' }
  saves.set(ip, [...today, Date.now()])
  if (saves.size > 5000) saves.clear()
  try {
    const payload = await getPayloadClient()
    const lead = await payload.create({
      collection: 'leads',
      data: {
        name,
        email,
        reason: 'consulting',
        message: need || '(from the chat)',
        locale,
        source: 'chat',
        wantsCall: i.wants_call === true,
        transcript: transcript.slice(-12),
      },
    })
    await notifyOwner(
      payload,
      'notifyChat',
      `Nuevo lead del chat: ${name}${i.wants_call === true ? ' (quiere llamada)' : ''}`,
      {
        title: `${name} dejó sus datos en el chat`,
        rows: [['Correo', email], ['Necesita', need], ['Quiere llamada', i.wants_call === true ? 'Sí' : 'No'], ['Idioma', locale]],
        text: `Conversación:\n\n${transcript.slice(-12).map((m) => `${m.role === 'user' ? 'Visitante' : 'Asistente'}: ${m.content}`).join('\n\n')}`,
        button: { label: 'Abrir en el CRM', url: adminUrl(`/collections/leads/${lead.id}`) },
      },
      email,
    )
    const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
    await autoReply(payload, { name, email, locale, bookingUrl: settings.bookingUrl })
    return { ok: true, text: 'Saved. Youssef will reply by email.' }
  } catch (err) {
    console.error('ask: save_contact failed', err)
    return { ok: false, text: 'Could not save right now: suggest the contact page instead.' }
  }
}

/** Lets the page show the "Ask me" button only when the server has an API key. */
export async function GET() {
  return Response.json({ ready: Boolean(process.env.ANTHROPIC_API_KEY) }, { headers: { 'cache-control': 'no-store' } })
}
