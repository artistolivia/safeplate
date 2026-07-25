import { computeStatus } from './status';
import type { Place } from '@/types';

/**
 * Group planner filter (PRD §7.1, FR-25): "safe for the circle's celiac
 * member(s) (non-stale, severity-matched) AND broadly appealing (... menu
 * depth >= N so the celiac isn't ordering the one sad salad)."
 *
 * This demo simplifies "severity-matched" to "currently verified" (celiac- or
 * community-confirmed and not decayed) since per-member severity matching
 * needs a fuller medical-profile model than this sample data carries.
 */
export function shortlistForGroup(
  places: Place[],
  options: { minMenuDepth: number; asOfIso?: string },
): Place[] {
  const { minMenuDepth, asOfIso } = options;
  return places
    .filter((place) => computeStatus(place, asOfIso) === 'verified')
    .filter((place) => place.menuDepth.confirmedSafeItems >= minMenuDepth)
    .sort((a, b) => b.menuDepth.confirmedSafeItems - a.menuDepth.confirmedSafeItems);
}
