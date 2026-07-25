import type { RequestTag } from '@/types';

/**
 * Diner-facing wording for a request's category, used both when a diner is
 * picking a category and when a restaurant sees it on the demand report.
 * Two buckets, not three: "a specific dish/ingredient/more variety" vs "a
 * kitchen practice" — those are the two things a restaurant can actually
 * act on differently (buy an ingredient vs. change a procedure).
 */
export const REQUEST_TAG_LABEL: Record<RequestTag, string> = {
  menu: 'A dish or ingredient',
  protocol: 'A kitchen practice',
};

/** Short form for compact chips (report tag pills, list rows) — the full
 * wording in REQUEST_TAG_LABEL is for the picker where there's more room. */
export const REQUEST_TAG_SHORT_LABEL: Record<RequestTag, string> = {
  menu: 'Dish',
  protocol: 'Practice',
};

export const REQUEST_TAGS: RequestTag[] = ['menu', 'protocol'];
