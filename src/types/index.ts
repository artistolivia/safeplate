/**
 * Core domain types for SafePlate, derived from docs/PRD-gf-map.md §5 (Core concepts)
 * and Appendix A (Circle & role permission matrix).
 */

/** A user holds exactly one role in this demo; in the full product a user can hold
 * different roles in different circles (PRD §4). */
export type Role = 'celiac' | 'ally' | 'restaurant';

export type SeverityLevel = 'celiac' | 'severe-sensitivity' | 'preference';

export interface SeverityProfile {
  level: SeverityLevel;
  label: string;
  notes?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  role: Role;
  avatarEmoji: string;
  tagline: string;
  circleId?: string;
  severity?: SeverityProfile;
  /** Set only when role === 'restaurant'; links to the Place they operate. */
  restaurantPlaceId?: string;
}

/** Trust tiers on every safety fact, ordered low → high (PRD §5). Tiers render
 * distinctly and never merge. */
export type TrustTier =
  'self-reported' | 'ally-researched' | 'celiac-confirmed' | 'community-verified';

/** Status is computed, never written (PRD Appendix A, enforcement note 1). */
export type PlaceStatus = 'unknown' | 'verified' | 'stale' | 'avoid';

export interface SafetyConfirmation {
  userId: string;
  date: string; // ISO date
  reacted?: boolean;
}

export interface SafetyField {
  key: string;
  label: string;
  value: string;
  tier: TrustTier;
  sourceUserId: string;
  date: string; // ISO date
}

/**
 * What kind of change a request is asking for — collapsed from an earlier
 * three-way menu/protocol/depth split to two, since "depth" asks ("more
 * than one safe side," "a GF dessert") are really just menu asks for more
 * variety, not a distinct axis from "a kitchen practice changed." See
 * domain/requestTags.ts for the diner-facing labels.
 */
export type RequestTag = 'menu' | 'protocol';

export interface MenuRequest {
  id: string;
  placeId: string;
  text: string;
  upvotes: number;
  tag: RequestTag;
}

export interface Wish {
  id: string;
  placeId: string;
  userId: string;
  partySize: number;
  date: string; // ISO date
}

export type GfKitchenStatus =
  'dedicated_menu' | 'marked_items' | 'some_options' | 'none_found' | 'unclear';

export type ResearchSignal = 'promising' | 'proceed-with-caution' | 'risky' | 'unknown';

/**
 * Pre-confirmation research about a place — menu review, public GF/celiac
 * guides, review-site mentions of "gluten"/"celiac". This is the Search-Mode
 * equivalent of an AI dossier draft (PRD §6): evidence to look at, never a
 * verdict. Critically, `research` never feeds `computeStatus` — a place can
 * have a glowing research summary and still render `unknown` until an actual
 * celiac-role user confirms something (PRD §1 design principle 1, §14 "false
 * sense of safety" risk). The UI must always pair this with a disclaimer.
 */
export interface PlaceResearch {
  gfKitchenStatus: GfKitchenStatus;
  signal: ResearchSignal;
  summary: string;
  gfOptions: { name: string; note: string | null }[];
  kitchenNotes: string | null;
  reviewFindings: { finding: string; tone: 'positive' | 'negative' | 'mixed' }[];
  questionsToAsk: string[];
  sourceLabel: string;
}

/**
 * How often reviews raise a *food quality* complaint specifically (taste,
 * consistency, temperature — not service, wait times, or price). This is a
 * qualitative read of available review text/summaries, not a computed
 * percentage: getting a true statistical rate would mean reading every
 * review, which isn't something a research pass over search results can
 * honestly claim. `undefined` on `GoogleReviewData.foodQualityConcern` means
 * no signal either way, not "checked and found nothing."
 */
export type FoodQualityConcernLevel = 'none' | 'some' | 'frequent';

/**
 * General Google-review data — distinct from `PlaceResearch`, which is
 * celiac/GF-specific. This is "how good is this place as a restaurant, and
 * how sure can we be," not "how celiac-safe is it": a place can have 4.8
 * stars and still be dangerous for a celiac diner if the kitchen doesn't
 * take cross-contact seriously, so this data feeds the celiac fit score as
 * one input among several, never as a stand-in for confirmed safety
 * (domain/celiacFitScore.ts keeps confirmed trust the dominant component).
 */
export interface GoogleReviewData {
  /** 0–5, one decimal place. */
  rating: number;
  reviewCount: number;
  foodQualityConcern?: FoodQualityConcernLevel;
  /** Short, sourced note backing a 'some'/'frequent' concern — omitted for 'none'. */
  foodQualityNote?: string;
}

export interface Place {
  id: string;
  name: string;
  cuisine: string;
  neighborhood: string;
  /** Broad grouping used for landing-page categorization (e.g. "Brooklyn / Queens"). */
  area: string;
  address: string;
  /** Google Maps search link built from name + address (PRD ask: "address, with
   * link to their google map's page"). */
  mapsUrl: string;
  menuUrl?: string;
  priceTier: 1 | 2 | 3;
  claimed: boolean;
  confirmations: SafetyConfirmation[];
  /** Months since the most recent confirmation before status decays to 'stale'. */
  decayMonths: number;
  checklist: SafetyField[];
  menuDepth: {
    confirmedSafeItems: number;
    hasDedicatedMenu: boolean;
  };
  research?: PlaceResearch;
  googleReviews?: GoogleReviewData;
}

export type ActivityAction =
  'added-evidence' | 'confirmed-field' | 'added-place' | 'created-plan' | 'voted';

export interface ActivityItem {
  id: string;
  actorId: string;
  action: ActivityAction;
  detail: string;
  date: string; // ISO date
}

export interface SharedListItem {
  placeId: string;
  addedByUserId: string;
  note?: string;
}

export interface SharedList {
  id: string;
  name: string;
  items: SharedListItem[];
}

export interface Circle {
  id: string;
  name: string;
  memberIds: string[];
  lists: SharedList[];
  activity: ActivityItem[];
}

/** Demand report — mirrors docs/mockups/demand-report-mockup.html / demand-report-verified-mockup.html.
 * `verified` selects which optional sections render, matching the two shipped mockups:
 * a pre-verification report (self-reported, unconverted demand) and a post-verification
 * report (community-verified, demand converting into visits). */
export interface DemandReport {
  id: string;
  restaurantPlaceId: string;
  restaurantName: string;
  neighborhood: string;
  period: string;
  generatedOn: string;
  verified: boolean;
  metroActiveDiners: number;
  partyMath: {
    primaryLabel: string;
    primaryValue: number;
    avgSeats: number;
    covers: number;
    avgTicket: number;
    estRevenue: number;
    note: string;
  };
  trend: { label: string; wishing: number; visiting?: number }[];
  requests: { votes: number; ask: string; tag: RequestTag }[];
  /** Present only on unverified reports ("How you compare" / feedback themes). */
  benchmark?: { value: string; label: string }[];
  benchmarkNote?: string;
  themes?: { count: number; name: string; example: string }[];
  /** Present only on unverified reports. */
  listingToday?: {
    status: PlaceStatus;
    selfReportedFields: string;
    confirmedItems: number;
    openRequests: number;
    note: string;
  };
  /** Present only on verified reports. */
  safetyRecord?: {
    statusHeldSince: string;
    confirmations: number;
    latestConfirmationDate: string;
    loggedVisits: number;
    reactions: number;
    freshnessNote: string;
    nextExpiry: string;
  };
  menuDepthList?: { name: string; meta: string }[];
  circleEffect?: { value: string; label: string }[];
  nextSteps?: { title: string; body: string; cta: string }[];
  timeline?: { date: string; what: string }[];
  aiTeaser: { label: string; body: string };
  ownerSummary: string;
  reportCode: string;
}
