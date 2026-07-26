import type { DemandReport } from '@/types';

/**
 * Two demand-report samples for the restaurant role, transcribed from
 * docs/mockups/demand-report-mockup.html (pre-verification, June 2026) and
 * demand-report-verified-mockup.html (post-verification, March 2027) — the
 * PRD's own "before/after" of the restaurant loop (§8) working as intended.
 */

const PRE_VERIFICATION_REPORT: DemandReport = {
  id: 'dr-2026-06',
  restaurantPlaceId: 'luna-ramen',
  restaurantName: 'Luna Ramen',
  neighborhood: 'Elmwood District',
  period: 'June 2026',
  generatedOn: '1 Jul 2026',
  verified: false,
  metroActiveDiners: 412,
  partyMath: {
    primaryLabel: 'parties wished for safe options here',
    primaryValue: 41,
    avgSeats: 3.4,
    covers: 138,
    avgTicket: 22,
    estRevenue: 3000,
    note: 'A "wish" is one tap by a diner on your listing: "we\'d eat here if it were safe for us." It carries party size because when the one gluten-free member vetoes a venue, the whole table books elsewhere — and you never hear about it. This page is that missing signal.',
  },
  trend: [
    { label: 'Jan', wishing: 12 },
    { label: 'Feb', wishing: 16 },
    { label: 'Mar', wishing: 21 },
    { label: 'Apr', wishing: 26 },
    { label: 'May', wishing: 33 },
    { label: 'Jun', wishing: 41 },
  ],
  requests: [
    { votes: 63, ask: 'A gluten-free noodle option (rice or shirataki)', tag: 'menu' },
    { votes: 41, ask: 'Tamari available in place of soy sauce', tag: 'menu' },
    { votes: 28, ask: 'Dedicated boil water for gluten-free noodles', tag: 'protocol' },
    { votes: 19, ask: 'More than one safe side or appetizer', tag: 'menu' },
  ],
  benchmark: [
    { value: '3', label: 'comparable noodle shops in your metro hold community-verified status' },
    { value: '4', label: 'confirmed-safe menu items at the median verified comparable' },
    { value: '9/mo', label: 'median wishing parties at verified comparables — a quarter of yours' },
  ],
  benchmarkNote:
    'Verified places show fewer wishes, not more — because their demand converts into visits instead of waiting at the door. High wish volume is unmet demand, and right now yours is the highest of any noodle restaurant in the metro.',
  themes: [
    {
      count: 9,
      name: 'The group default is "somewhere else"',
      example: "Our friend can't risk it here, so the six of us went down the street.",
    },
    {
      count: 7,
      name: 'Staff unsure about broth ingredients',
      example: "Asked whether the shoyu broth contains barley; the server couldn't say either way.",
    },
  ],
  listingToday: {
    status: 'unknown',
    selfReportedFields: '0 / 12 fields',
    confirmedItems: 0,
    openRequests: 4,
    note: 'Status is set only by diner verification — never by SafePlate, and never by you. What you can do is give diners something to verify.',
  },
  nextSteps: [
    {
      title: 'Complete your self-reported profile',
      body: 'About 10 minutes: equipment, prep areas, training. It displays in its own clearly labeled tier — it doesn\'t make you "verified," it gives diners a starting point.',
      cta: 'Start profile',
    },
    {
      title: 'Answer the standard safety questionnaire in writing',
      body: 'The same questions diners ask at the counter — broth base, shared water, fryer — answered once, attributed to you, dated.',
      cta: 'Open questionnaire',
    },
    {
      title: 'Pilot one gluten-free item',
      body: 'Announce a trial — say, rice noodles with tamari broth. We notify the 41 wishing parties near you, collect structured feedback for two weeks, and you decide keep or kill with real numbers.',
      cta: 'Plan a pilot',
    },
  ],
  aiTeaser: {
    label: 'AI · advisory',
    body: 'Menu gap preview: 5 of your 14 menu items appear to be one substitution away from safely gluten-free. Request the full gap analysis to see each change, what it requires, and which of the requests above it would answer. Advisory only — never a certification.',
  },
  ownerSummary:
    '"41 parties — roughly 138 covers — told SafePlate in June that they\'d eat at Luna Ramen if it were safe for their gluten-free member, up from 12 in January. Their top ask is a rice-noodle option with tamari; three comparable noodle shops in the metro already convert this demand. A two-week pilot of one item would test it with an audience that has already raised its hand."',
  reportCode: 'LR-2026-06',
};

const POST_VERIFICATION_REPORT: DemandReport = {
  id: 'dr-2027-03',
  restaurantPlaceId: 'luna-ramen',
  restaurantName: 'Luna Ramen',
  neighborhood: 'Elmwood District',
  period: 'March 2027',
  generatedOn: '1 Apr 2027',
  verified: true,
  metroActiveDiners: 690,
  partyMath: {
    primaryLabel: 'parties logged a safe visit here',
    primaryValue: 87,
    avgSeats: 3.4,
    covers: 296,
    avgTicket: 22,
    estRevenue: 6500,
    note: "In the June 2026 report this line read 41 parties wishing. These are only diners who logged their visit in SafePlate — the true count of covers you're serving from this audience is higher.",
  },
  trend: [
    { label: 'Oct', wishing: 24, visiting: 31 },
    { label: 'Nov', wishing: 19, visiting: 44 },
    { label: 'Dec', wishing: 16, visiting: 58 },
    { label: 'Jan', wishing: 14, visiting: 61 },
    { label: 'Feb', wishing: 12, visiting: 73 },
    { label: 'Mar', wishing: 11, visiting: 87 },
  ],
  requests: [
    { votes: 22, ask: 'Gluten-free gyoza', tag: 'menu' },
    { votes: 9, ask: 'A gluten-free dessert', tag: 'menu' },
    { votes: 6, ask: "Smaller kids' portion of the shoyu", tag: 'menu' },
  ],
  safetyRecord: {
    statusHeldSince: '14 Sep 2026',
    confirmations: 3,
    latestConfirmationDate: '22 Feb 2027',
    loggedVisits: 312,
    reactions: 0,
    freshnessNote:
      'Verification ages by design — kitchens change. Your oldest confirmation expires 14 Jun 2027; status holds while at least two stay current. A re-answered questionnaire after any equipment or staffing change keeps diners confirming. Outcomes above are diner-reported, not a guarantee — the clock is what keeps them meaningful.',
    nextExpiry: '14 Jun 2027',
  },
  menuDepthList: [
    { name: 'Shoyu ramen · rice noodles, tamari broth', meta: "pilot Aug '26 → kept" },
    { name: 'Spicy miso ramen · rice noodles', meta: "added Nov '26" },
    { name: 'Chicken paitan · rice noodles', meta: "added Nov '26" },
    { name: 'Rice-paper vegetable rolls', meta: "added Jan '27" },
    { name: 'Cucumber sunomono', meta: "added Jan '27" },
    { name: 'Sticky rice with braised pork', meta: "added Jan '27" },
  ],
  circleEffect: [
    { value: '34', label: 'circles have Luna Ramen on a saved list (+9 this quarter)' },
    { value: '19', label: 'group dining plans included you in March' },
    {
      value: '14',
      label: "of those parties were mixed — most seats at the table weren't gluten-free",
    },
  ],
  timeline: [
    { date: "Jul '26", what: 'Claimed profile, completed all 12 self-reported fields' },
    { date: "Aug '26", what: 'Piloted rice-noodle shoyu with 41 wishing parties → kept' },
    { date: "Sep '26", what: 'Community-verified after 3 independent celiac confirmations' },
    {
      date: "Nov '26",
      what: 'Added two ramen variants; dedicated GF prep shelf noted, diners re-confirmed',
    },
    {
      date: "Mar '27",
      what: 'Metro leader in confirmed menu depth; 87 safe-visit parties this month',
    },
  ],
  aiTeaser: {
    label: 'AI · advisory',
    body: 'Pilot suggestion: gyoza is your last high-volume gap and the main thing the remaining 11 wishing parties mention. A rice-wrapper pilot would reach 22 requesters plus every circle that saved you. Advisory only — your kitchen, your call.',
  },
  ownerSummary:
    '"Since verification in September, monthly safe-visit parties grew from 31 to 87 — roughly 296 covers in March, with zero reactions reported across 312 logged visits. Two-thirds of our SafePlate group bookings are mixed parties, so the gluten-free seat is bringing three others with it. One meaningful gap remains: gyoza, requested 22 times. A rice-wrapper pilot would test it with an audience that has already asked."',
  reportCode: 'LR-2027-03',
};

/** Ordered newest-first, matching how the dashboard lists report history. */
export const DEMAND_REPORTS: DemandReport[] = [POST_VERIFICATION_REPORT, PRE_VERIFICATION_REPORT];

export function getDemandReportById(id: string): DemandReport | undefined {
  return DEMAND_REPORTS.find((r) => r.id === id);
}
