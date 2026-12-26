'use client'

import { Button, useDocumentInfo, useField } from '@payloadcms/ui'
import { useEffect, useState } from 'react'

const API = '/api/globals/email-settings'

export function PasswordInput() {
  const { value, setValue } = useField<string>({ path: 'password' })
  const { lastUpdateTime } = useDocumentInfo()
  const [saved, setSaved] = useState(false)
  useEffect(() => {
    fetch(`${API}/status`, { credentials: 'include' })
      .then((r) => r.json())
      .then((d: { saved?: boolean }) => setSaved(Boolean(d.saved)))
      .catch(() => {})
  }, [lastUpdateTime])
  return (
    <div className="field-type text">
      <label className="field-label" htmlFor="smtp-password">
        App password
      </label>
      <div className="field-type__wrap">
        <input id="smtp-password" type="password" autoComplete="new-password" value={value ?? ''} onChange={(e) => setValue(e.target.value)} placeholder={saved ? 'Saved. Type to replace it.' : ''} />
      </div>
      <div className="field-description">In Zoho: Account → Security → App Passwords. It is stored encrypted and never shown again.</div>
    </div>
  )
}

export function TestButton() {
  const [state, setState] = useState<{ busy?: boolean; ok?: boolean; message?: string }>({})
  const run = async () => {
    setState({ busy: true })
    try {
      const res = await fetch(`${API}/test`, { method: 'POST', credentials: 'include' })
      setState((await res.json()) as { ok: boolean; message: string })
    } catch {
      setState({ ok: false, message: 'The site did not answer. Try again.' })
    }
  }
  return (
    <div className="field-type">
      <Button type="button" buttonStyle="secondary" onClick={run} disabled={state.busy}>
        {state.busy ? 'Sending…' : 'Send a test email'}
      </Button>
      <p role="status" style={{ margin: 0 }}>
        {state.message ?? 'Save your changes first.'}
      </p>
    </div>
  )
}
