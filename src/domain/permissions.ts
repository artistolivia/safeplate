import type { Role } from '@/types';

/**
 * Encodes PRD Appendix A — Circle & role permission matrix. The UI consults this
 * module instead of scattering `role === 'celiac'` checks through screens, so the
 * permission rules stay in one auditable place (PRD: "Role-scoped authorization
 * everywhere," §10 NFR).
 *
 * This is a client-side *rendering* gate only — the PRD is explicit that real
 * enforcement belongs at the API/row-level-security layer (§10, Appendix A note 3).
 * A mock frontend has no backend, so this module exists to keep the demo honest
 * about who could do what, not to serve as the security boundary.
 */
export type Capability =
  | 'view-circle'
  | 'add-place'
  | 'fill-checklist-draft'
  | 'confirm-safety-field'
  | 'create-wish'
  | 'create-menu-request'
  | 'create-shared-list'
  | 'post-restaurant-update'
  | 'view-demand-dashboard'
  | 'send-private-feedback'
  | 'invite-members';

const MATRIX: Record<Role, Set<Capability>> = {
  celiac: new Set<Capability>([
    'view-circle',
    'add-place',
    'fill-checklist-draft',
    'confirm-safety-field',
    'create-wish',
    'create-menu-request',
    'create-shared-list',
    'send-private-feedback',
    'invite-members',
  ]),
  ally: new Set<Capability>([
    'view-circle',
    'add-place',
    'fill-checklist-draft',
    'create-wish',
    'create-menu-request',
    'create-shared-list',
    'send-private-feedback',
    'invite-members',
  ]),
  restaurant: new Set<Capability>(['post-restaurant-update', 'view-demand-dashboard']),
};

export const CAPABILITY_LABEL: Record<Capability, string> = {
  'view-circle': 'View circle map, lists, plans, feed',
  'add-place': 'Add places, links, evidence, notes',
  'fill-checklist-draft': 'Fill safety-checklist fields',
  'confirm-safety-field': 'Confirm a checklist field (celiac-confirmed)',
  'create-wish': 'Create a wish (carries party size)',
  'create-menu-request': 'Create / upvote menu requests',
  'create-shared-list': 'Create shared lists (folders) & save places to them',
  'post-restaurant-update': 'Post updates, answer requests & questionnaire',
  'view-demand-dashboard': 'View demand dashboard',
  'send-private-feedback': 'Send private feedback to a restaurant',
  'invite-members': 'Invite members / assign roles',
};

export const ALL_CAPABILITIES: Capability[] = Object.keys(CAPABILITY_LABEL) as Capability[];

export function can(role: Role, capability: Capability): boolean {
  return MATRIX[role].has(capability);
}

/** "Only users with the medical stake confirm it" (PRD §1, design principle 1). */
export function canConfirmSafety(role: Role): boolean {
  return can(role, 'confirm-safety-field');
}
