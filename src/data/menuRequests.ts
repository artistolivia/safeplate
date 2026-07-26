import type { MenuRequest } from '@/types';

/** Matches "Still on the wishlist" in docs/mockups/demand-report-verified-mockup.html, plus a
 * couple of requests for other places so the place-detail screen has content. */
export const MENU_REQUESTS: MenuRequest[] = [
  { id: 'mr-1', placeId: 'luna-ramen', text: 'Gluten-free gyoza', upvotes: 22, tag: 'menu' },
  { id: 'mr-2', placeId: 'luna-ramen', text: 'A gluten-free dessert', upvotes: 9, tag: 'menu' },
  {
    id: 'mr-3',
    placeId: 'luna-ramen',
    text: 'Smaller kids’ portion of the shoyu',
    upvotes: 6,
    tag: 'menu',
  },
  {
    id: 'mr-4',
    placeId: 'green-table',
    text: 'Confirm the toaster situation in writing',
    upvotes: 4,
    tag: 'protocol',
  },
  {
    id: 'mr-5',
    placeId: 'fonda-maiz',
    text: 'A dedicated GF-safe salsa bar station',
    upvotes: 11,
    tag: 'protocol',
  },
  {
    id: 'mr-6',
    placeId: 'fonda-maiz',
    text: 'More than one GF dessert option',
    upvotes: 5,
    tag: 'menu',
  },
];

export function requestsForPlace(placeId: string): MenuRequest[] {
  return MENU_REQUESTS.filter((r) => r.placeId === placeId).sort((a, b) => b.upvotes - a.upvotes);
}
