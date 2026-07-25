import type { UserProfile } from '@/types';

/**
 * Sample profiles, one per role (PRD §4 — Users). `SAMPLE_PROFILES` are the
 * three switchable "sign in as" demo accounts; `CIRCLE_ONLY_USERS` exist so the
 * circle has enough independent celiac members to demonstrate corroboration
 * (FR-22: community-verified needs >= 2 independent celiac confirmations).
 */
export const SAMPLE_PROFILES: UserProfile[] = [
  {
    id: 'u-maya',
    name: 'Maya Chen',
    role: 'celiac',
    avatarEmoji: '🌾',
    tagline: 'Celiac · confirms safety for The Gluten Detectives circle',
    circleId: 'c-gluten-detectives',
    severity: {
      level: 'celiac',
      label: 'Celiac disease',
      notes: 'Diagnosed 2019. Reacts to trace cross-contact, not just whole servings.',
    },
  },
  {
    id: 'u-sam',
    name: 'Sam Okafor',
    role: 'ally',
    avatarEmoji: '🤝',
    tagline: "Ally · does the legwork so Maya doesn't have to ask every time",
    circleId: 'c-gluten-detectives',
  },
  {
    id: 'u-devon',
    name: 'Devon Park',
    role: 'restaurant',
    avatarEmoji: '🍜',
    tagline: 'GM, Luna Ramen · claimed profile, runs pilots',
    restaurantPlaceId: 'luna-ramen',
  },
];

/** Additional circle members referenced by activity feed, confirmations, and
 * shared lists — not switchable in the profile picker, but part of the story. */
export const CIRCLE_ONLY_USERS: UserProfile[] = [
  {
    id: 'u-priya',
    name: 'Priya Nair',
    role: 'celiac',
    avatarEmoji: '🌾',
    tagline: 'Celiac · second confirmer in the circle',
    circleId: 'c-gluten-detectives',
    severity: {
      level: 'celiac',
      label: 'Celiac disease',
    },
  },
  {
    id: 'u-jordan',
    name: 'Jordan Reyes',
    role: 'ally',
    avatarEmoji: '🤝',
    tagline: 'Ally · plans the birthday dinners',
    circleId: 'c-gluten-detectives',
  },
];

export const ALL_USERS: UserProfile[] = [...SAMPLE_PROFILES, ...CIRCLE_ONLY_USERS];

export function getUserById(id: string): UserProfile | undefined {
  return ALL_USERS.find((u) => u.id === id);
}
