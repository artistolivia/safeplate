import type { Wish } from '@/types';

/**
 * Raw wishes for a couple of unclaimed/thin-menu places, kept deliberately on
 * both sides of the k >= 5 anonymity gate (MIN_K_ANONYMITY in domain/partyMath)
 * so the UI can demonstrate PRD §8.1: "A demand signal of '3 people' is worse
 * than silence — it must never undercut the pitch."
 */
export const WISHES: Wish[] = [
  // green-table: only 2 parties — must render as hidden, not "2".
  { id: 'w-1', placeId: 'green-table', userId: 'u-sam', partySize: 2, date: '2027-03-02' },
  { id: 'w-2', placeId: 'green-table', userId: 'u-jordan', partySize: 3, date: '2027-03-10' },

  // fonda-maiz: 6 parties — clears the gate, renders as an aggregate.
  { id: 'w-3', placeId: 'fonda-maiz', userId: 'u-maya', partySize: 4, date: '2027-02-01' },
  { id: 'w-4', placeId: 'fonda-maiz', userId: 'u-sam', partySize: 2, date: '2027-02-14' },
  { id: 'w-5', placeId: 'fonda-maiz', userId: 'u-jordan', partySize: 5, date: '2027-02-20' },
  { id: 'w-6', placeId: 'fonda-maiz', userId: 'u-priya', partySize: 2, date: '2027-03-01' },
  { id: 'w-7', placeId: 'fonda-maiz', userId: 'u-maya', partySize: 3, date: '2027-03-15' },
  { id: 'w-8', placeId: 'fonda-maiz', userId: 'u-sam', partySize: 4, date: '2027-03-22' },
];

export function wishesForPlace(placeId: string): Wish[] {
  return WISHES.filter((w) => w.placeId === placeId);
}
