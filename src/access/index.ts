import type { Access, FieldAccess, PayloadRequest } from 'payload'

export type Role = 'owner' | 'editor' | 'author' | 'member'

type MaybeUser = PayloadRequest['user']

export const hasRole = (user: MaybeUser, ...roles: Role[]): boolean => {
  if (!user || user.collection !== 'users') return false
  const userRoles = ((user as { roles?: Role[] | null }).roles ?? []) as Role[]
  return roles.some((r) => userRoles.includes(r))
}

export const isOwner: Access = ({ req }) => hasRole(req.user, 'owner')
export const isStaff: Access = ({ req }) => hasRole(req.user, 'owner', 'editor')
export const isLoggedIn: Access = ({ req }) => Boolean(req.user)
export const anyone: Access = () => true
export const nobody: Access = () => false

export const isOwnerField: FieldAccess = ({ req }) => hasRole(req.user, 'owner')
export const isStaffField: FieldAccess = ({ req }) => hasRole(req.user, 'owner', 'editor')

/** Staff see everything; everyone else only sees published documents. */
export const publishedOrStaff: Access = ({ req }) => {
  if (hasRole(req.user, 'owner', 'editor')) return true
  return { _status: { equals: 'published' } }
}

/** The owner edits any account; everyone else, editors included, only their own (an editor must not reset the owner's password). */
export const ownerOrSelf: Access = ({ req }) => {
  if (hasRole(req.user, 'owner')) return true
  return req.user ? { id: { equals: req.user.id } } : false
}

/** Staff: all. Logged-in users: their own documents. */
export const staffOrSelf: Access = ({ req }) => {
  if (hasRole(req.user, 'owner', 'editor')) return true
  if (req.user) return { id: { equals: req.user.id } }
  return false
}
