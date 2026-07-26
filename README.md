# SafePlate (frontend prototype)

A React Native + Expo (SDK 54) front end for **SafePlate** — the gluten-free dining app
described in [`docs/PRD-gf-map.md`](docs/PRD-gf-map.md). This is a Search-Mode-only, mock-data UI: no backend, no AI
calls, no auth. It exists to make the PRD's data model, trust tiers, and restaurant demand
loop tangible as a real, navigable app.

## What's here

- **Three role-based sample profiles** you can switch between live from the Profile tab:
  Maya Chen (celiac), Sam Okafor (ally), Devon Park (restaurant — GM of Luna Ramen).
  Navigation itself is role-aware: restaurants get a Dashboard tab instead of Map/Circle,
  matching PRD Appendix A's permission matrix exactly.
- **Two demand-report mockups**, transcribed from
  [`docs/mockups/demand-report-mockup.html`](docs/mockups/demand-report-mockup.html)
  (pre-verification, June 2026) and
  [`docs/mockups/demand-report-verified-mockup.html`](docs/mockups/demand-report-verified-mockup.html)
  (post-verification, March 2027), rendered as native screens under the restaurant Dashboard.
- **76 places**: 70 real NYC restaurants (50 from NYC Restaurant Week Summer 2026 + 20 from a
  curated GF guide — see `data/nycRestaurantWeekData.js` / `nycGlutenFreeData.js`), each with a
  real street address, a Google Maps link, a pre-confirmation GF research summary (menu +
  review-site findings), and — for 68 of the 70 — real Google rating/review-count data (see
  `data/nycRestaurantDetails.ts`'s header for which 2 honestly have no defensible number
  instead of a guessed one); plus 6 fictional demo places covering every status/trust-tier
  combination in the PRD (unknown, verified, community-verified, stale, avoid). The landing
  page groups all of it by neighborhood area, with search, a GF-kitchen quick filter, and a
  cuisine filter (50+ raw cuisine strings bucketed into ~20 browsable categories — see
  `domain/placeFilters.ts`'s `deriveCuisineCategory`), and sorts each area's places by trust
  tier first, celiac fit score (below) only as a tiebreak within a tier — see `trustRank` /
  `sortByFitScore` in `domain/celiacFitScore.ts`.
- **A celiac fit score** (`domain/celiacFitScore.ts`) — a documented 0–100 rubric across six
  components (confirmed trust, GF kitchen signal, GF review sentiment, confirmed menu depth,
  Google rating credibility-weighted by review count, and a food-quality-concern read), shown
  on every place card and broken down in full on the place detail screen. It is evidence, not
  a verdict, and two separate, separately-tested guarantees keep it that way: `trustRank` sorts
  every list by confirmation tier before it ever looks at score, so no amount of research or
  reviews can outrank a real celiac confirmation in _ordering_; and within a tier, confirmed
  trust (the same computed status shown everywhere else) is capped so that the other five
  components _combined_ — plus one narrow exception below — can never reach the "strong" _band_
  without a real celiac confirmation — `MAX_UNCONFIRMED_SCORE` encodes that as a tested
  invariant, not just a comment. A reaction report forces the whole score to 0 and the trust
  rank to its lowest tier, regardless of anything else. Two components read a place's
  dedicated-GF-kitchen status
  (`menuDepth.hasDedicatedMenu`) as a structural fact rather than a subjective safety claim: menu
  depth scores full marks outright (its whole menu is GF by definition, so "how many items are
  available" isn't really in question), and confirmed trust grants a small amount of trust
  (`DEDICATED_KITCHEN_UNCONFIRMED_TRUST_POINTS` — well below even a lapsed real confirmation)
  before any celiac has confirmed it. Both are withheld if that same research is flagged `risky`.
- **A demo circle** ("The Gluten Detectives") with shared lists, a group planner, and an
  activity feed.
- **Interactive wishing, menu requests, and folders** — celiac/ally accounts can wish a place
  (party size capped at a plausible 8, one counted wish per person per place per month), add
  and upvote menu requests, and save places into named, circle-shared folders.

## Architecture

```
src/
  app/            expo-router routes — thin route files only (no logic, not unit-tested;
                  see "Coverage" below for why)
  screens/        actual screen implementations, tested in isolation from the router
  components/     reusable UI (badges, cards, report sections in components/report/,
                  place-detail widgets in components/place/)
  domain/         pure business logic: status computation, trust tiers, k-anonymity /
                  party math, the Appendix A permission matrix, the group-planner filter,
                  landing-page search/filter/grouping/cuisine-categorization, research-signal
                  labels, Google-review credibility weighting (googleReviews.ts), and the
                  celiac fit score rubric (celiacFitScore.ts)
  data/           mock + real data: users, places, circle, demand reports, and the real-
                  restaurant merge (nycSeedPlaces.ts + nycRestaurantDetails.ts transform
                  the two hand-researched nycRestaurantWeekData.js / nycGlutenFreeData.js
                  source files into typed Place records)
  context/        UserContext (current sample profile) plus WishesContext, RequestsContext,
                  and FoldersContext — the mutable "backend" this mock frontend doesn't have,
                  composed together in AppProviders
  theme/          colors, spacing, typography (lifted from the report mockups' CSS)
  types/          the PRD §5 data model as TypeScript types
  test-utils/     test-only helpers (provider wrapper, expo-router mock)
```

Screens read data straight from the `data/` modules and route through `domain/` for anything
the PRD treats as _computed_ rather than _stored_ — most importantly, a place's safety
`status` is never a field you set; it's derived from confirmations + decay + reactions every
time (`domain/status.ts`), exactly as PRD Appendix A specifies. This holds even for the 70 real
restaurants: they seed with `confirmations: []`, so they render `unknown` no matter how
promising their `research` summary reads — `PlaceResearchCard` is deliberately styled unlike
`TrustBadge`/`StatusPill` so pre-confirmation research can never be mistaken for a celiac
confirmation (PRD §1 design principle 1, §14's "false sense of safety" risk).

Route files under `src/app/` are intentionally kept to 1–3 lines (import a screen, forward
route params as props). That's what makes screens testable without mounting the real router.

## Requirements

- Node.js 20+
- iOS Simulator / Android Emulator (optional — the web target works out of the box)

## Getting started

```bash
npm install
npm run start      # then press i / a / w, or scan the QR code with Expo Go
npm run ios         # or: npm run android / npm run web
```

This project is pinned to **Expo SDK 54** (`expo@54.0.36`, React Native 0.81.5, React 19.1.0,
expo-router ~6.0.24) — see `AGENTS.md` before changing any Expo/React Native dependency.

## Testing

```bash
npm test              # run once
npm run test:watch    # watch mode
npm run test:coverage # with coverage; enforces an 80% floor on branches/functions/lines/statements
npm run typecheck
npm run lint
```

Stack: Jest + `jest-expo` + React Native Testing Library. Coverage excludes `src/app/**`
(route glue), barrel `index.ts` files (pure re-exports), and `src/test-utils/**` (test
infrastructure, not product code) — everything else is measured. Current coverage is ~98%
statements/lines, ~99% functions, ~93% branches, all above the 80% requirement.

Two API notes if you add tests: `@testing-library/react-native` v14's `render` and
`fireEvent.*` are both `async` — always `await` them, or assertions will run before the
component finishes mounting/updating.

## Design notes / where this diverges from the PRD

This is a **front-end-only prototype**, so a few things are simplified or stubbed:

- No backend, no accounts, no persistence — "signing in" just swaps which mock profile
  `UserContext` hands to the screens. `WishesContext` / `RequestsContext` / `FoldersContext`
  hold real in-memory state for the session (so wishing, adding/upvoting requests, and saving
  to folders genuinely work), but nothing survives a reload.
- The "map" is a categorized, searchable list (`HomeScreen`) rather than MapLibre — the PRD's
  own suggested implementation (§11) treats the map as a rendering detail on top of the same
  place data.
- The 70 real restaurants' GF research (`place.research`) was compiled by searching each
  restaurant individually against celiac/GF review sites and the restaurant's own menu — see
  the header comments in `nycRestaurantWeekData.js` / `nycGlutenFreeData.js`. It is **not** a
  live-verified read of any current menu; treat it the way the app itself frames it, as a
  starting point, and always confirm with the restaurant directly.
- A wish's party size is capped at 8 (not 12) and deduped to one counted wish per user per
  place per calendar month — both straight from PRD §14's own mitigation for this exact risk:
  "party sizes capped at plausible values, dedupe per place per month." See
  `domain/partyMath.ts`.
- Folders are the PRD's "Shared list" concept (§5) — circle-shared, not personal, matching
  Appendix A's "Create shared lists & plans" row (✓ celiac/ally, ✗ restaurant).
- The group planner's "severity-matched" filter (PRD §7.1) is simplified to "currently
  verified," since modeling per-member severity matching needs a fuller medical-profile
  system than sample data can usefully carry — see the comment in `domain/groupPlanner.ts`.
- The client-side `domain/permissions.ts` matrix is a **rendering** gate, not a security
  boundary — the PRD is explicit (§10, Appendix A note 3) that real enforcement belongs in
  row-level security at the API layer, which doesn't exist here.
- The safety checklist (`place.checklist`) is still static seed data — there's no UI yet for
  an ally to draft a field or a celiac to confirm one. The permission plumbing for it already
  exists (`fill-checklist-draft` / `confirm-safety-field` in `domain/permissions.ts`); only the
  editing screens are unbuilt.
