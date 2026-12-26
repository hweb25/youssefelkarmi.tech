import type { CollectionConfig } from 'payload'

import { hasRole, isOwner, isOwnerField, ownerOrSelf, staffOrSelf } from '../access'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['name', 'email', 'roles', 'createdAt'],
    group: 'People',
  },
  auth: {
    tokenExpiration: 60 * 60 * 24 * 7,
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
    cookies: { sameSite: 'Lax', secure: process.env.NODE_ENV === 'production' },
  },
  access: {
    // Only Owner and Editor can open the admin panel; members use the site dashboard.
    admin: ({ req }) => hasRole(req.user, 'owner', 'editor'),
    read: staffOrSelf,
    create: isOwner,
    update: ownerOrSelf,
    delete: isOwner,
  },
  hooks: {
    beforeChange: [
      // The very first account is always the Owner.
      async ({ req, operation, data }) => {
        if (operation === 'create') {
          const { totalDocs } = await req.payload.count({ collection: 'users', req })
          if (totalDocs === 0) data.roles = ['owner']
        }
        return data
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text' },
    {
      name: 'roles',
      type: 'select',
      hasMany: true,
      defaultValue: ['member'],
      required: true,
      saveToJWT: true,
      access: { update: isOwnerField },
      options: [
        { label: 'Owner', value: 'owner' },
        { label: 'Editor', value: 'editor' },
        { label: 'Community Author', value: 'author' },
        { label: 'Member', value: 'member' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'avatar', type: 'upload', relationTo: 'media' },
    { name: 'jobTitle', type: 'text' },
    { name: 'bio', type: 'textarea', localized: true },
    {
      name: 'social',
      type: 'group',
      fields: [
        { name: 'linkedin', type: 'text' },
        { name: 'x', type: 'text' },
        { name: 'website', type: 'text' },
      ],
    },
    {
      name: 'language',
      type: 'select',
      defaultValue: 'es',
      options: [
        { label: 'Español', value: 'es' },
        { label: 'English', value: 'en' },
      ],
    },
  ],
}
