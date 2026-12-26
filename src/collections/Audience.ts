import type { CollectionConfig } from 'payload'

import { isOwner, isStaff, nobody } from '../access'
import { slugField } from '../fields/slug'
import { revalidateAfterChange } from '../hooks/revalidate'

/**
 * The CRM: every contact-form message and every chat visitor who leaves an email.
 * Created only by the site's server action and the chat's save_contact tool.
 */
export const Leads: CollectionConfig = {
  slug: 'leads',
  labels: { singular: 'Lead', plural: 'CRM · Leads' },
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['name', 'email', 'source', 'reason', 'status', 'wantsCall', 'createdAt'],
    listSearchableFields: ['name', 'email', 'company', 'message'],
    group: 'CRM',
  },
  access: { read: isStaff, create: nobody, update: isStaff, delete: isOwner },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'company', type: 'text' },
    {
      name: 'reason',
      type: 'select',
      required: true,
      options: [
        { label: 'Consulting', value: 'consulting' },
        { label: 'Course support', value: 'support' },
        { label: 'Partnership', value: 'partnership' },
        { label: 'Press', value: 'press' },
        { label: 'Other', value: 'other' },
      ],
    },
    { name: 'message', type: 'textarea', required: true },
    { name: 'locale', type: 'text' },
    { name: 'sourcePage', type: 'text' },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'Contacted', value: 'contacted' },
        { label: 'Qualified', value: 'qualified' },
        { label: 'Closed', value: 'closed' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'source', type: 'text', defaultValue: 'contact-form', admin: { position: 'sidebar', description: 'contact-form or chat' } },
    { name: 'wantsCall', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar', description: 'Asked for a call or meeting.' } },
    { name: 'meetingAt', type: 'date', admin: { position: 'sidebar', date: { pickerAppearance: 'dayAndTime' }, description: 'Booked call, if any.' } },
    { name: 'aiReply', type: 'textarea', admin: { readOnly: true, description: 'Automatic first reply the assistant emailed to this person.' } },
    { name: 'aiRepliedAt', type: 'date', admin: { readOnly: true, position: 'sidebar' } },
    { name: 'transcript', type: 'json', admin: { readOnly: true, description: 'Chat conversation, for leads that came from the chat.' } },
    { name: 'notes', type: 'textarea', admin: { description: 'Your private notes.' } },
  ],
}

export const Subscribers: CollectionConfig = {
  slug: 'subscribers',
  admin: { useAsTitle: 'email', defaultColumns: ['email', 'locale', 'source', 'status', 'createdAt'], group: 'Audience' },
  access: { read: isStaff, create: nobody, update: isStaff, delete: isOwner },
  fields: [
    { name: 'email', type: 'email', required: true, unique: true, index: true },
    { name: 'locale', type: 'text' },
    { name: 'source', type: 'text', admin: { description: 'newsletter, lead magnet slug, checkout…' } },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'subscribed',
      options: [
        { label: 'Subscribed', value: 'subscribed' },
        { label: 'Unsubscribed', value: 'unsubscribed' },
      ],
    },
    { name: 'consentAt', type: 'date' },
  ],
}

/** Free downloads gated by email (PRD/BRD templates, SEO checklist…). */
export const LeadMagnets: CollectionConfig = {
  slug: 'lead-magnets',
  admin: { useAsTitle: 'title', group: 'Audience' },
  // The form's server action reads it; public reads would hand out the file without the email.
  access: { read: isStaff, create: isStaff, update: isStaff, delete: isStaff },
  hooks: { afterChange: [revalidateAfterChange] },
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    { name: 'description', type: 'textarea', localized: true },
    { name: 'cover', type: 'upload', relationTo: 'media' },
    {
      name: 'file',
      type: 'upload',
      relationTo: 'media',
      required: true,
      admin: { description: 'The PDF or file delivered after the visitor leaves an email.' },
    },
    slugField(),
    { name: 'active', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
  ],
}
