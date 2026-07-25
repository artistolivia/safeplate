import type { Place, PlaceStatus } from '@/types';

/**
 * Status is computed, never written (PRD Appendix A, enforcement note 1):
 * "No API route exists to set a place's status; it derives from confirmation
 * records, the decay clock, and `reacted` freezes."
 *
 * Rules (PRD §5, §5 trust tiers, FR-22):
 * - Any confirmation with `reacted: true` freezes the place at `avoid`, permanently
 *   overriding decay and further confirmations.
 * - Zero confirmations → `unknown`.
 * - `community-verified` requires >= 2 independent celiac confirmations, with at
 *   least one within the decay window (default 9 months).
 * - A single confirmation within the decay window → `verified`.
 * - Any confirmation exists, but the newest is older than the decay window → `stale`.
 */
export const DEFAULT_DECAY_MONTHS = 9;

function monthsBetween(fromIso: string, toIso: string): number {
  const from = new Date(fromIso);
  const to = new Date(toIso);
  const months = (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
  const dayAdjustment = to.getDate() < from.getDate() ? -1 : 0;
  return months + dayAdjustment;
}

export function computeStatus(
  place: Pick<Place, 'confirmations' | 'decayMonths'>,
  asOfIso: string = new Date().toISOString(),
): PlaceStatus {
  const { confirmations, decayMonths } = place;

  if (confirmations.some((c) => c.reacted)) {
    return 'avoid';
  }

  if (confirmations.length === 0) {
    return 'unknown';
  }

  const sorted = [...confirmations].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
  const newest = sorted[0];

  if (monthsBetween(newest.date, asOfIso) >= decayMonths) {
    return 'stale';
  }

  return 'verified';
}

/** Distinguishes plain `verified` from `community-verified` for badge rendering.
 * Kept separate from computeStatus so the PlaceStatus union stays small and the
 * corroboration rule (FR-22) is independently testable. */
export function isCommunityVerified(
  place: Pick<Place, 'confirmations' | 'decayMonths'>,
  asOfIso: string = new Date().toISOString(),
): boolean {
  if (computeStatus(place, asOfIso) !== 'verified') return false;
  const independentConfirmers = new Set(place.confirmations.map((c) => c.userId));
  const hasRecent = place.confirmations.some(
    (c) => monthsBetween(c.date, asOfIso) < place.decayMonths,
  );
  return independentConfirmers.size >= 2 && hasRecent;
}

/**
 * "Unknown" on its own reads like an error state rather than the deliberate,
 * common default it actually is (every freshly seeded place starts here —
 * see nycSeedPlaces.ts). "Not yet confirmed" says the same thing about *why*
 * it's unknown: no celiac has confirmed safety here, not "something's wrong."
 */
export const STATUS_LABEL: Record<PlaceStatus, string> = {
  unknown: 'Not yet confirmed',
  verified: 'Verified',
  stale: 'Stale — needs re-verification',
  avoid: 'Avoid',
};

/** One sentence of plain-language context per status, for screens with room
 * to explain rather than just label (e.g. place detail, never the compact
 * list-card pill). */
export const STATUS_DESCRIPTION: Record<PlaceStatus, string> = {
  unknown:
    'No celiac has confirmed safety here yet. Any research below is a starting point, not a guarantee.',
  verified: 'At least one celiac confirmed a safety field here within the last 9 months.',
  stale:
    'A celiac confirmed this before, but it’s past the 9-month re-verification window — treat it as unconfirmed again.',
  avoid:
    'A celiac reported a reaction here. This freezes the status, overriding any other confirmation.',
};
