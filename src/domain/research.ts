import type { GfKitchenStatus, ResearchSignal } from '@/types';

/** Labels for `place.research` — pre-confirmation evidence, deliberately
 * styled distinctly from TRUST_TIER_LABEL/STATUS_LABEL so it never reads as
 * a safety verdict (PRD §1 design principle 1, §14 "false sense of safety"). */
export const GF_KITCHEN_STATUS_LABEL: Record<GfKitchenStatus, string> = {
  dedicated_menu: 'Dedicated GF kitchen or menu',
  marked_items: 'GF items marked on the menu',
  some_options: 'Some GF options reported',
  none_found: 'No GF options found',
  unclear: 'Unclear from available research',
};

export const RESEARCH_SIGNAL_LABEL: Record<ResearchSignal, string> = {
  promising: 'Research looks promising',
  'proceed-with-caution': 'Proceed with caution',
  risky: 'Real risk flagged in research',
  unknown: 'Not enough research yet',
};

/** When the seed research (nycRestaurantWeekData.js / nycGlutenFreeData.js)
 * was gathered — one batch date, surfaced so "this reads great" comes with
 * "and it might be stale by now, confirm before you go." */
export const RESEARCH_GATHERED_ON = '20 Jul 2026';
