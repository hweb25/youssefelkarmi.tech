import type { Endpoint, GlobalConfig } from 'payload'

import { hasRole, isOwner } from '../access'
import { MAIL_DEFAULTS, mailSettings, ownerAddress, renderMail, sendSmtp } from '../lib/mail'

/** Turns the mail server's error into something the owner can act on. */
function explain(err: unknown): string {
  const e = err as { code?: string; responseCode?: number; message?: string }
  if (e.code === 'EAUTH' || e.responseCode === 535)
    return 'Zoho rejected the user or password. Create an app password (Zoho Account → Security → App Passwords) and paste it here. If it still fails, check that the server is the one Zoho shows for your account.'
  if (e.code === 'ETIMEDOUT' || e.code === 'ECONNREFUSED' || e.code === 'ESOCKET' || e.code === 'ECONNECTION')
    return 'Could not reach the mail server. Try port 587. If that fails too, the hosting provider may be blocking outgoing mail.'
  if (e.code === 'EDNS' || e.code === 'ENOTFOUND') return 'That mail server name does not exist. Check "Mail server".'
  return e.message?.slice(0, 300) || 'Unknown error.'
}

const status: Endpoint = {
  path: '/status',
  method: 'get',
  handler: async (req) => {
    if (!hasRole(req.user, 'owner')) return Response.json({ error: 'forbidden' }, { status: 403 })
    const { smtp, passwordEnc } = await mailSettings(req.payload)
    return Response.json({ ready: Boolean(smtp), saved: Boolean(passwordEnc) })
  },
}

const test: Endpoint = {
  path: '/test',
  method: 'post',
  handler: async (req) => {
    if (!hasRole(req.user, 'owner')) return Response.json({ error: 'forbidden' }, { status: 403 })
    try {
      const to = await ownerAddress(req.payload)
      const sent = await sendSmtp(req.payload, {
        to,
        subject: 'Prueba de correo: youssefelkarmi.tech',
        ...renderMail({ title: 'El correo del sitio funciona', text: 'Este mensaje salió de tu sitio por SMTP. Los avisos llegarán a esta dirección.' }),
      })
      if (!sent) return Response.json({ ok: false, message: 'Write the password, save, and try again.' })
      return Response.json({ ok: true, message: `Sent to ${to}. Check the inbox and the spam folder.` })
    } catch (err) {
      req.payload.logger.error({ err }, 'Email test failed')
      return Response.json({ ok: false, message: explain(err) })
    }
  },
}

const toggle = (name: string, label: string) => ({ name, label, type: 'checkbox' as const, defaultValue: true })

export const EmailSettings: GlobalConfig = {
  slug: 'email-settings',
  label: 'Email & notifications',
  admin: { group: 'Settings', description: 'The account the site sends mail from, and which notices you get.' },
  access: { read: isOwner, update: isOwner },
  endpoints: [status, test],
  hooks: {
    beforeChange: [
      ({ data, req }) => {
        const typed = typeof data.password === 'string' ? data.password.trim() : ''
        if (typed) data.passwordEnc = req.payload.encrypt(typed)
        delete data.password
        return data
      },
    ],
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'host', label: 'Mail server', type: 'text', defaultValue: MAIL_DEFAULTS.host, admin: { width: '70%', description: 'Zoho free plan: smtp.zoho.com. Zoho paid plan: smtppro.zoho.com.' } },
        { name: 'port', label: 'Port', type: 'number', defaultValue: MAIL_DEFAULTS.port, min: 1, max: 65535, admin: { width: '30%', description: '465, or 587 if 465 is blocked.' } },
      ],
    },
    { name: 'user', label: 'Email account', type: 'email', defaultValue: MAIL_DEFAULTS.user, admin: { description: 'Mail is sent from this address.' } },
    { name: 'password', label: 'App password', type: 'text', virtual: true, admin: { components: { Field: '/components/admin/EmailFields#PasswordInput' } } },
    { name: 'passwordEnc', type: 'text', hidden: true },
    { name: 'fromName', label: 'Sender name', type: 'text', defaultValue: MAIL_DEFAULTS.fromName },
    { name: 'test', type: 'ui', admin: { components: { Field: '/components/admin/EmailFields#TestButton' } } },
    { name: 'notifyTo', label: 'Send my notices to', type: 'email', admin: { description: 'Empty: the contact email in Site Settings.' } },
    {
      type: 'collapsible',
      label: 'Notices and automatic replies',
      fields: [
        toggle('notifyContact', 'Someone sends the contact form'),
        toggle('notifyChat', 'Someone leaves their details in the chat'),
        toggle('notifySubscriber', 'New newsletter subscriber'),
        toggle('notifyDownload', 'Someone downloads a free resource'),
        toggle('autoReply', 'Send an automatic reply to anyone who writes from the form or the chat'),
        toggle('welcomeSubscriber', 'Send new subscribers a confirmation with an unsubscribe link'),
      ],
    },
  ],
}
