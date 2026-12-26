'use client'

import { useActionState, useEffect } from 'react'

import { contactAction, type FormState, leadMagnetAction, subscribeAction } from '@/app/(frontend)/actions'
import { type Dict, href, type Locale } from '@/lib/i18n'
import { track } from '@/lib/track'

/** Counts a form once it was really accepted by the server. Only the form's name is sent, never its content. */
const useFormSent = (state: FormState, name: string, form: string) => {
  const ok = !!state?.ok
  const error = state && !state.ok ? state : null
  useEffect(() => {
    if (ok) track({ name, content_name: form, lead_type: state?.reason })
  }, [ok, name, form, state?.reason])
  useEffect(() => {
    if (error) track({ name: 'form_error', content_name: form, method: error.error })
  }, [error, form])
}

/** Visually hidden field that bots fill in and humans never see. */
const Honeypot = () => (
  <div className="hp" aria-hidden="true">
    <label>
      Website
      <input type="text" name="website" tabIndex={-1} autoComplete="off" />
    </label>
  </div>
)

/** Privacy line under each form (LFPDPPP: tell people how their data is used before they send it). */
const PrivacyNote = ({ locale, newsletter = false }: { locale: Locale; newsletter?: boolean }) => (
  <p className="form-note">
    {
      {
        es: newsletter ? 'Sin spam; puedes darte de baja cuando quieras. ' : 'Uso tus datos solo para responderte. ',
        en: newsletter ? 'No spam; unsubscribe any time. ' : 'I only use your details to reply to you. ',
        fr: newsletter ? 'Pas de spam ; désinscription à tout moment. ' : 'J’utilise vos données uniquement pour vous répondre. ',
      }[locale]
    }
    <a href={href(locale, '/aviso-de-privacidad')}>{{ es: 'Aviso de privacidad', en: 'Privacy Notice', fr: 'Politique de confidentialité' }[locale]}</a>
  </p>
)

const ErrorMsg = ({ state, d }: { state: FormState; d: Dict }) =>
  state && !state.ok ? (
    <p className="form-msg form-msg--error" role="alert">
      {d.error}
    </p>
  ) : null

export function NewsletterForm({ locale, d, source = 'newsletter', compact = false }: { locale: Locale; d: Dict; source?: string; compact?: boolean }) {
  const [state, action, pending] = useActionState(subscribeAction, null)
  useFormSent(state, 'newsletter_signup', source)
  if (state?.ok) return <p className="form-msg" role="status">{d.subscribed}</p>
  return (
    <form action={action} className={compact ? 'inline-form inline-form--compact' : 'inline-form'}>
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="source" value={source} />
      <Honeypot />
      <label className="sr-only" htmlFor={`nl-${source}`}>{d.emailLabel}</label>
      <input id={`nl-${source}`} type="email" name="email" required autoComplete="email" placeholder={d.emailLabel} />
      <button type="submit" className="btn btn--primary" disabled={pending}>
        {d.subscribe}
      </button>
      <ErrorMsg state={state} d={d} />
      {compact ? null : <PrivacyNote locale={locale} newsletter />}
    </form>
  )
}

export function LeadMagnetForm({ locale, d, slug }: { locale: Locale; d: Dict; slug: string }) {
  const [state, action, pending] = useActionState(leadMagnetAction, null)
  useFormSent(state, 'lead_magnet', slug)
  if (state?.ok && state.download)
    return (
      <p className="form-msg" role="status">
        {d.downloadReady}{' '}
        <a className="btn btn--primary" href={state.download.url} download>
          {d.download}
        </a>
      </p>
    )
  return (
    <form action={action} className="inline-form">
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="magnet" value={slug} />
      <Honeypot />
      <label className="sr-only" htmlFor={`lm-${slug}`}>{d.emailLabel}</label>
      <input id={`lm-${slug}`} type="email" name="email" required autoComplete="email" placeholder={d.emailLabel} />
      <button type="submit" className="btn btn--primary" disabled={pending}>
        {d.getIt}
      </button>
      <ErrorMsg state={state} d={d} />
      <PrivacyNote locale={locale} newsletter />
    </form>
  )
}

export function ContactForm({ locale, d, turnstileSiteKey }: { locale: Locale; d: Dict; turnstileSiteKey?: string }) {
  const [state, action, pending] = useActionState(contactAction, null)
  useFormSent(state, 'generate_lead', 'contact')
  // A product link from the shop (?product=…) starts the message with a price request.
  const prefill = (el: HTMLTextAreaElement | null) => {
    if (!el || el.value) return
    const product = new URLSearchParams(window.location.search).get('product')
    if (product) el.value = { es: `Hola, me interesa: ${product}. ¿Me das el precio?`, en: `Hi, I'm interested in: ${product}. Could you send me the price?`, fr: `Bonjour, je suis intéressé par : ${product}. Pouvez-vous m'indiquer le prix ?` }[locale]
  }
  if (state?.ok) return <p className="form-msg form-msg--big" role="status">{d.sent}</p>
  return (
    <form action={action} className="contact-form">
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="sourcePage" value={`/${locale}/contact`} />
      <Honeypot />
      <div className="field-row">
        <label>
          <span>{d.name}</span>
          <input name="name" required autoComplete="name" maxLength={120} />
        </label>
        <label>
          <span>{d.email}</span>
          <input type="email" name="email" required autoComplete="email" maxLength={200} />
        </label>
      </div>
      <div className="field-row">
        <label>
          <span>{d.company}</span>
          <input name="company" autoComplete="organization" maxLength={120} />
        </label>
        <label>
          <span>{d.reason}</span>
          <select name="reason" defaultValue="consulting">
            {Object.entries(d.reasons).map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label>
        <span>{d.message}</span>
        <textarea name="message" required minLength={10} maxLength={5000} rows={6} ref={prefill} />
      </label>
      {turnstileSiteKey ? <div className="cf-turnstile" data-sitekey={turnstileSiteKey} /> : null}
      <PrivacyNote locale={locale} />
      <button type="submit" className="btn btn--primary" disabled={pending}>
        {pending ? d.sending : d.send}
      </button>
      <ErrorMsg state={state} d={d} />
    </form>
  )
}
