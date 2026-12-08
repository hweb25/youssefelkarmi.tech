import type { CollectionConfig } from 'payload'

import { anyone, isStaff } from '../access'
import { slugField } from '../fields/slug'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'

const taxonomyAccess = { read: anyone, create: isStaff, update: isStaff, delete: isStaff }

export const Categories: CollectionConfig = {
  slug: 'categories',
  admin: {
    useAsTitle: 'title',
    group: 'Blog',
    description: 'Content pillars. Each category page works as the pillar hub for its cluster posts.',
  },
  access: taxonomyAccess,
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    slugField(),
    { name: 'description', type: 'textarea', localized: true },
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}

export const Tags: CollectionConfig = {
  slug: 'tags',
  admin: { useAsTitle: 'title', group: 'Blog' },
  access: taxonomyAccess,
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [{ name: 'title', type: 'text', required: true, localized: true }, slugField()],
}
