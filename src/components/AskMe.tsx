'use client'

import React, { useEffect, useRef, useState } from 'react'

import type { Locale } from '@/lib/i18n'
import { track } from '@/lib/track'

type Turn = { role: 'user' | 'assistant'; content: string }

const T = {
  es: {
    open: 'Pregúntame',
    title: 'Pregúntame',
    sub: 'Asistente con IA sobre el trabajo de Youssef',
    hello: 'Hola. Pregúntame sobre los servicios, la experiencia o la forma de trabajar de Youssef.',
    placeholder: 'Escribe tu pregunta…',
    send: 'Enviar',
    close: 'Cerrar',
    thinking: 'Pensando…',
    note: 'Respuestas generadas por IA. Para cotizar, usa la página de contacto.',
    error: 'No pude responder ahora. Intenta de nuevo o escribe a contact@youssefelkarmi.tech.',
    rate: 'Llegaste al límite de preguntas por ahora. Intenta más tarde.',
    chips: ['¿Qué servicios ofrece?', '¿En qué industrias ha trabajado?', '¿Qué es GEO?'],
  },
  en: {
    open: 'Ask me',
    title: 'Ask me',
    sub: "AI assistant about Youssef's work",
    hello: "Hi. Ask me about Youssef's services, experience or way of working.",
    placeholder: 'Type your question…',
    send: 'Send',
    close: 'Close',
    thinking: 'Thinking…',
    note: 'AI-generated answers. For a quote, use the contact page.',
    error: "I couldn't answer right now. Try again or email contact@youssefelkarmi.tech.",
    rate: "You've reached the question limit for now. Please try later.",
    chips: ['What services does he offer?', 'Which industries has he worked in?', 'What is GEO?'],
  },
  fr: {
    open: 'Posez une question',
    title: 'Posez une question',
    sub: 'Assistant IA sur le travail de Youssef',
    hello: 'Bonjour. Posez-moi vos questions sur les services, l’expérience ou la façon de travailler de Youssef.',
    placeholder: 'Écrivez votre question…',
    send: 'Envoyer',
    close: 'Fermer',
    thinking: 'Réflexion…',
    note: 'Réponses générées par IA. Pour un devis, utilisez la page de contact.',
    error: 'Je n’ai pas pu répondre. Réessayez ou écrivez à contact@youssefelkarmi.tech.',
    rate: 'Vous avez atteint la limite de questions pour le moment. Réessayez plus tard.',
    chips: ['Quels services propose-t-il ?', 'Dans quels secteurs a-t-il travaillé ?', 'Qu’est-ce que le GEO ?'],
  },
} as const

export function AskMe({ locale }: { locale: Locale }) {
  const t = T[locale]
  const [open, setOpen] = useState(false)
  const [turns, setTurns] = useState<Turn[]>([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [ready, setReady] = useState(false)
  const list = useRef<HTMLDivElement>(null)
  const field = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    fetch('/api/ask')
      .then((r) => r.json())
      .then((d: { ready?: boolean }) => setReady(Boolean(d.ready)))
      .catch(() => setReady(false))
  }, [])

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight })
  }, [turns, busy, error])

  useEffect(() => {
    if (!open) return
    field.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  async function ask(text: string) {
    const q = text.trim()
    if (!q || busy) return
    const next: Turn[] = [...turns, { role: 'user', content: q }]
    setTurns(next)
    setInput('')
    setError('')
    setBusy(true)
    // Only that a question was asked is counted, never its text.
    track({ name: 'chat_question', metric_value: next.filter((m) => m.role === 'user').length })
    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ locale, messages: next }),
      })
      const data = (await res.json().catch(() => ({}))) as { reply?: string; lead?: boolean }
      if (data.lead) track({ name: 'generate_lead', content_name: 'chat', lead_type: 'consulting' })
      if (res.ok && data.reply) setTurns([...next, { role: 'assistant', content: data.reply }])
      else setError(res.status === 429 ? t.rate : t.error)
    } catch {
      setError(t.error)
    } finally {
      setBusy(false)
    }
  }

  if (!ready) return null

  return (
    <>
      <button type="button" className="askme__fab" aria-expanded={open} aria-controls="askme" onClick={() => {
          if (!open) track({ name: 'chat_open' })
          setOpen(!open)
        }}>
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="M12 3c4.97 0 9 3.36 9 7.5S16.97 18 12 18c-.9 0-1.77-.1-2.6-.3L5 20l.9-3.6C4.1 15.05 3 12.9 3 10.5 3 6.36 7.03 3 12 3Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M12 7.2l.85 1.95 1.95.85-1.95.85L12 12.8l-.85-1.95L9.2 10l1.95-.85L12 7.2Z" fill="currentColor" />
        </svg>
        <span>{t.open}</span>
      </button>

      {open ? (
        <section id="askme" className="askme" role="dialog" aria-label={t.title}>
          <header className="askme__head">
            <div>
              <strong>{t.title}</strong>
              <span>{t.sub}</span>
            </div>
            <button type="button" className="askme__close" onClick={() => setOpen(false)} aria-label={t.close}>
              ×
            </button>
          </header>

          <div className="askme__list" ref={list} aria-live="polite">
            <p className="askme__msg askme__msg--bot">{t.hello}</p>
            {!turns.length ? (
              <div className="askme__chips">
                {t.chips.map((c) => (
                  <button key={c} type="button" onClick={() => ask(c)}>
                    {c}
                  </button>
                ))}
              </div>
            ) : null}
            {turns.map((m, i) => (
              <p key={i} className={`askme__msg askme__msg--${m.role === 'user' ? 'me' : 'bot'}`}>
                {m.content}
              </p>
            ))}
            {busy ? <p className="askme__msg askme__msg--bot askme__msg--wait">{t.thinking}</p> : null}
            {error ? <p className="askme__msg askme__msg--err">{error}</p> : null}
          </div>

          <form
            className="askme__form"
            onSubmit={(e) => {
              e.preventDefault()
              ask(input)
            }}
          >
            <textarea
              ref={field}
              rows={1}
              maxLength={800}
              value={input}
              placeholder={t.placeholder}
              aria-label={t.placeholder}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  ask(input)
                }
              }}
            />
            <button type="submit" disabled={busy || !input.trim()} aria-label={t.send}>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M4 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </form>
          <p className="askme__note">{t.note}</p>
        </section>
      ) : null}
    </>
  )
}
