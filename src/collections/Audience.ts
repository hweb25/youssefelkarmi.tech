import type { CollectionConfig } from 'payload'

import { anyone, isOwner, isStaff, nobody } from '../access'
import { slugField } from '../fields/slug'
import { revalidateAfterChange } from '../hooks/revalidate'

/** Contact-form submissions. Created only by the site's server action. */
export const Leads: CollectionConfig = {
  slug: 'leads',
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['name', 'email', 'reason', 'status', 'createdAt'],
    group: 'Audience',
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
  access: { read: anyone, create: isStaff, update: isStaff, delete: isStaff },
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
