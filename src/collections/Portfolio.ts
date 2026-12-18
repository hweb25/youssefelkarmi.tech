import type { CollectionConfig } from 'payload'

import { anyone, isStaff, isStaffField, publishedOrStaff } from '../access'
import { slugField } from '../fields/slug'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'

const hooks = { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] }
const staffWrite = { create: isStaff, update: isStaff, delete: isStaff }

/** Career timeline on the Experience page. */
export const ExperienceItems: CollectionConfig = {
  slug: 'experience-items',
  labels: { singular: 'Experience', plural: 'Experience' },
  admin: { useAsTitle: 'role', defaultColumns: ['role', 'employer', 'startDate', 'endDate'], group: 'Profile' },
  defaultSort: '-startDate',
  access: { read: anyone, ...staffWrite },
  hooks,
  fields: [
    { name: 'role', type: 'text', required: true, localized: true },
    {
      name: 'company',
      type: 'text',
      required: true,
      access: { read: isStaffField },
      admin: { description: 'Internal only: never shown on the site or in the public API.' },
    },
    {
      name: 'employer',
      type: 'text',
      localized: true,
      admin: { description: 'Shown on the site instead of the company name: industry, region and size (e.g. "Global beauty retailer (Mexico)").' },
    },
    { name: 'location', type: 'text', localized: true },
    { name: 'startDate', type: 'date', required: true, admin: { date: { pickerAppearance: 'monthOnly' } } },
    { name: 'endDate', type: 'date', admin: { date: { pickerAppearance: 'monthOnly' }, description: 'Empty = current role' } },
    { name: 'summary', type: 'textarea', localized: true },
    { name: 'highlights', type: 'array', localized: true, fields: [{ name: 'text', type: 'text', required: true }] },
    { name: 'logo', type: 'upload', relationTo: 'media' },
  ],
}

export const CaseStudies: CollectionConfig = {
  slug: 'case-studies',
  admin: { useAsTitle: 'title', group: 'Profile' },
  versions: { drafts: true },
  access: { read: publishedOrStaff, ...staffWrite },
  hooks,
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    { name: 'client', type: 'text' },
    { name: 'problem', type: 'textarea', localized: true, required: true },
    { name: 'approach', type: 'textarea', localized: true, required: true },
    {
      name: 'results',
      type: 'array',
      localized: true,
      admin: { description: 'Results with numbers, e.g. "+42%" / "organic traffic in 6 months".' },
      fields: [
        { name: 'value', type: 'text', required: true },
        { name: 'label', type: 'text', required: true },
      ],
    },
    { name: 'image', type: 'upload', relationTo: 'media' },
    slugField(),
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  admin: { useAsTitle: 'name', group: 'Profile' },
  access: { read: anyone, ...staffWrite },
  hooks,
  fields: [
    { name: 'quote', type: 'textarea', required: true, localized: true },
    { name: 'name', type: 'text', required: true },
    { name: 'role', type: 'text', localized: true },
    { name: 'company', type: 'text' },
    { name: 'photo', type: 'upload', relationTo: 'media' },
    { name: 'featured', type: 'checkbox', defaultValue: true },
  ],
}

export const Services: CollectionConfig = {
  slug: 'services',
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'priceFrom', 'order'], group: 'Profile' },
  defaultSort: 'order',
  versions: { drafts: true },
  access: { read: publishedOrStaff, ...staffWrite },
  hooks,
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    { name: 'summary', type: 'textarea', required: true, localized: true },
    { name: 'deliverables', type: 'array', localized: true, fields: [{ name: 'text', type: 'text', required: true }] },
    { name: 'priceFrom', type: 'text', localized: true, admin: { description: 'e.g. "Desde $8,000 MXN"' } },
    {
      name: 'ctaUrl',
      type: 'text',
      admin: { description: 'LinkedIn Services or booking link. Empty = site booking link.' },
    },
    slugField(),
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
