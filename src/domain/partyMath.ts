import type { Wish } from '@/types';

/**
 * "The party math — why one diner is never one cover" (docs/mockups/demand-report-mockup.html).
 * A wish carries party size because one celiac vetoes for the whole table.
 */
export interface PartyMathResult {
  parties: number;
  covers: number;
  estRevenue: number;
}

export function computePartyMath(
  parties: number,
  avgSeats: number,
  avgTicket: number,
): PartyMathResult {
  const covers = Math.round(parties * avgSeats);
  const estRevenue = Math.round(covers * avgTicket);
  return { parties, covers, estRevenue };
}

export function aggregateWishes(wishes: Wish[]): PartyMathResult & { avgSeats: number } {
  const parties = wishes.length;
  const totalSeats = wishes.reduce((sum, w) => sum + w.partySize, 0);
  const avgSeats = parties === 0 ? 0 : totalSeats / parties;
  const covers = Math.round(totalSeats);
  return { parties, covers, avgSeats, estRevenue: 0 };
}

/**
 * A wish's party size is a claim about real demand, not a free-form number —
 * PRD §14 risk mitigation: "party sizes capped at plausible values, dedupe
 * per place per month." Two rules follow directly from that sentence:
 *
 * 1. `MAX_PLAUSIBLE_PARTY_SIZE` caps the stepper. 12 (the old cap) is a
 *    banquet, not a dinner party, and would let one tap distort a metro's
 *    covers estimate; 8 is generous for a large celiac-inclusive group while
 *    staying inside what one table actually seats.
 * 2. `isSameWishMonth` backs a dedupe rule: the app should count at most one
 *    wish per user per place per month, so demand reflects distinct
 *    households, not one enthusiastic tapper re-confirming daily.
 */
export const MAX_PLAUSIBLE_PARTY_SIZE = 8;
export const MIN_PARTY_SIZE = 1;
export const DEFAULT_PARTY_SIZE = 2;

export function clampPartySize(size: number): number {
  return Math.min(MAX_PLAUSIBLE_PARTY_SIZE, Math.max(MIN_PARTY_SIZE, Math.round(size)));
}

export function isSameWishMonth(aIso: string, bIso: string): boolean {
  const a = new Date(aIso);
  const b = new Date(bIso);
  return a.getUTCFullYear() === b.getUTCFullYear() && a.getUTCMonth() === b.getUTCMonth();
}

/** Finds this user's wish for this place in the same calendar month as
 * `asOfIso`, if any — the dedupe check a wish form should run before letting
 * a second submission through. */
export function findWishThisMonth(
  wishes: Wish[],
  userId: string,
  placeId: string,
  asOfIso: string,
): Wish | undefined {
  return wishes.find(
    (w) => w.userId === userId && w.placeId === placeId && isSameWishMonth(w.date, asOfIso),
  );
}

/**
 * k-anonymity gate (PRD §8.3, FR-34): "Every restaurant-visible number passes
 * the k >= 5 filter before render." A count below k must never reach a
 * restaurant-facing surface — not even as a small honest number, since
 * "a demand signal of '3 people' is worse than silence" (PRD §8.1).
 */
export const MIN_K_ANONYMITY = 5;

export function kAnonymize(count: number, minimum: number = MIN_K_ANONYMITY): number | null {
  return count >= minimum ? count : null;
}

/**
 * Density gate (PRD §8.1, FR-34, default 150): the demand dashboard stays dark
 * for a whole metro until enough diners are active there, so early numbers
 * never undercut the restaurant pitch.
 */
export const DEFAULT_DENSITY_GATE = 150;

export function isDashboardUnlocked(
  activeDinersInMetro: number,
  gate: number = DEFAULT_DENSITY_GATE,
): boolean {
  return activeDinersInMetro >= gate;
}

export function formatCurrencyShort(amount: number): string {
  if (amount >= 1000) {
    const thousands = amount / 1000;
    const rounded = Math.round(thousands * 10) / 10;
    return `$${rounded}K`;
  }
  return `$${amount}`;
}
