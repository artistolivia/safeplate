# PRD: SafePlate — Gluten-Free Dining for Celiacs, Their People, and Their Restaurants

|                   |                                                                      |
| ----------------- | -------------------------------------------------------------------- |
| **Version**       | 0.2 (draft) — adds multi-user Circles + Restaurant demand loop       |
| **Status**        | Multi-sided app; v0.1 personal edition survives as Phase 0 prototype |
| **Date**          | July 19, 2026                                                        |
| **Modes**         | Search Mode (free, no API spend) · AI Mode (Claude API)              |
| **Companion doc** | PRD-thesis-journal.md (shares the two-mode architecture)             |

---

## 1. Summary

An app for celiacs **and the people around them** to find safe, genuinely good dining — and a feedback loop that grows the supply of it. Three connected experiences:

1. **Individual research** (from v0.1): structured safety checklists, evidence capture, verified statuses with decay.
2. **Circles**: a celiac's friends and family share the map, do research legwork, and plan group meals that work for _everyone_ at the table.
3. **Restaurant loop**: diner demand becomes visible to restaurants ("40 parties chose elsewhere this month"), diners request specific menu expansions, and restaurants pilot new GF items with a ready audience — attacking the real problem: not zero options, but _too few good restaurants and too-thin menus_.

Both modes persist across all three: **Search Mode** (free — CRUD, link-out research, aggregation, $0 to test every feature) and **AI Mode** (Claude API — scanning, mining, synthesis, ~$1–2/user/month equivalent).

Design principles, in priority order:

1. **AI researches, humans verify — and only celiac-role humans confirm safety.** Allies and restaurants can contribute evidence; only users with the medical stake confirm it. Unknown defaults to unsafe.
2. **Trust is never for sale.** Restaurants can claim profiles, self-report, and buy tools someday — they can never buy, influence, or self-assign a safety status or ranking. Self-reported is a visually distinct tier, permanently.
3. **Demand is aggregated; identity is private.** Restaurants see counts and party sizes, never individuals. Health-adjacent data (severity, reactions) is private by default.
4. **Search Mode is the base layer.** Every feature has a $0 version; AI expands, never gates.

## 2. Problem

**The diner's problem is social.** Celiacs rarely dine alone; one person's constraint becomes the whole table's constraint. Friends and family _want_ to help — pick the birthday restaurant, vet the work-dinner venue — but the research lives in the celiac's head or notes app, so every group plan routes through them ("is this place okay for you?"). Allies need a way to answer "where can I take Sam?" without asking Sam.

**The supply problem is invisibility.** The complaint is not "no GF options" — it's _not enough good restaurants_, and even willing ones offer one or two afterthought items. Restaurants under-invest because the demand is invisible: when a celiac vetoes a venue, the restaurant loses a party of four and never learns why. No channel exists for diners to say "I'd come, and bring people, if you did X" — or for a restaurant to test a GF item with an audience that will actually show up.

## 3. Goals & non-goals

**Goals**

1. A new restaurant is assessable in ≤10 minutes; every first visit is preceded by a completed checklist.
2. An ally can independently answer "where can we take our celiac person tonight?" in under 5 minutes, with a place the _whole group_ will enjoy.
3. Celiac demand becomes legible to restaurants — measured in parties and covers, not complaints.
4. GF menus measurably deepen: menu items added or expanded attributably via the app.
5. Search Mode costs $0 for diners; AI features stay within per-user budget caps.
6. No safety status ever renders without human celiac confirmation; no status is ever purchasable.

**Non-goals (v1):** reservations, payments, ads or paid placement (**permanent** non-goal for placement), public review-platform warfare, other allergens (schema should not preclude), native apps (PWA first), delivery integration.

## 4. Users

- **Celiac** (or equivalent medical-severity diner): researches, confirms safety, logs visits and outcomes. The only role that can set `verified`.
- **Ally** (friend/family): full research and planning powers — adds places, gathers evidence, fills draft checklists, proposes plans, votes — but cannot confirm safety.
- **Restaurant** (claimed operator): maintains a self-reported profile, sees aggregated demand, responds to requests, runs pilots. Cannot touch diner-side data or status.

A user can hold different roles in different circles (a celiac is an ally in their celiac friend's circle).

## 5. Core concepts (data model)

Everything from v0.1 remains — Place, Safety checklist (every field: value + date + source), Evidence, Status lifecycle with decay, Visit log, Severity profile — with these additions:

- **User & Circle** — a circle has members with roles; per-member severity profiles; circle-level sharing consents.
- **Trust tiers on every safety fact** — `self-reported` (restaurant) < `ally-researched` (draft) < `celiac-confirmed` < `community-verified` (≥2 independent celiac confirmations, at least one recent). Tiers render distinctly and never merge.
- **Shared list** — collaboratively edited place collections ("Date night," "Near the office").
- **Plan** — a group dining event: party composition, constraints, candidate places, votes, decision.
- **Wish** — one tap on any unverified/thin-menu place: "we'd eat here if it were safe / had more options," carrying party size. The atomic unit of demand.
- **Menu request** — a specific, upvotable ask attached to a place ("GF pasta," "dedicated fryer," "more than a salad").
- **Pilot** — a restaurant's trial GF item: announcement, interested-diner notifications, structured feedback window, keep/kill outcome.
- **Menu depth** — per place: count of confirmed-safe items and whether a dedicated GF menu exists. Surfaced everywhere, because "technically has an option" ≠ "good place to eat."

## 6. Core research modes (carried from v0.1, condensed)

**Search Mode (P0, $0):** OSM `diet:gluten_free` seeding via Overpass (seeds arrive `unknown`), Nominatim geocoding, MapLibre map; prebuilt link-out research searches per place; paste-a-link evidence; manual checklists; static per-cuisine question scripts; visit log; automatic status decay (default 9 months).

**AI Mode (Claude API):** menu-photo scanner (`claude-sonnet-4-6`, interactive, permanent "Advisory — confirm with staff" footer); evidence miner (`claude-haiku-4-5`, severity-aware, quotes + URLs required); dossier drafts (per-field suggestions with citations and confidence — humans accept per field; the output schema has no verdict field); question-script generator. Optional server-side web search ($0.01/search) off by default; page fetching bills tokens only.

**Per-user cost (unchanged from v0.1):** ~15 assessments + 10 scans/month ≈ **$0.80–1.25/month** at Haiku 4.5 ($1/$5 MTok) and Sonnet 4.6 ($3/$15 MTok) rates; hard cap default $5. Verify current rates before build.

## 7. Circles — collaboration for celiacs, friends, and family

### 7.1 Search Mode features (P0, $0)

- **Circle creation & roles.** Invite by link; per-member severity; celiac member(s) designated as safety confirmers.
- **Shared map & lists.** The circle sees one map: verified places, candidates, wishes, notes. Shared lists are co-edited.
- **Delegated research.** Allies fill _draft_ checklists and attach evidence; drafts queue for the celiac's one-tap per-field confirmation. The v0.1 verify principle, made social: many hands research, one authority confirms.
- **Group planner.** Filter by the constraint _and_ the group: safe for the circle's celiac member(s) (non-stale, severity-matched) AND broadly appealing (cuisine, price, general rating, menu depth ≥ N so the celiac isn't ordering the one sad salad). Output: a shortlist.
- **Polls & decision log.** Vote on the shortlist; the plan records who's coming and what was decided; past plans become the circle's memory ("where did we go for Dad's 60th?").
- **Activity feed.** "Maya added evidence for Luna Ramen," "Sam confirmed the fryer question." Lightweight, keeps allies engaged.

### 7.2 AI Mode features

- **Group concierge** (`claude-sonnet-4-6`): natural-language plan → cited shortlist. "Six people Saturday, one celiac, near downtown, good cocktails, under $40/head" → 3 candidates, each with the safety basis (linked to confirmed checklist fields only — the concierge cannot cite unverified claims as safety support) plus why the non-celiacs will like it.
- **Plan brief:** one-tap shareable blurb for the group chat: where, why it works for everyone, what the celiac member can order (from confirmed items).
- **Translated dining cards** (P1) for traveling circles.

## 8. Restaurant loop — making demand visible and menus deeper

### 8.1 Search Mode features (P0, $0)

- **Wishes with party math.** Every wish carries party size, because one celiac redirects the whole table. The demand unit shown to restaurants is _parties and estimated covers_, not individuals: "This month: 38 parties, ~130 covers, wished for safe options here."
- **Menu requests + upvotes.** Specific, ranked asks per place. Directly targets menu thinness: the top request at many places will literally be "more than one or two items."
- **Claimed profiles.** Restaurants verify ownership, self-report protocols (rendered in the `self-reported` tier only — it never colors a place safe), post updates ("dedicated fryer installed 6/2026" — which prompts, not replaces, diner re-verification), and answer the standard question script once in writing.
- **Private structured feedback.** Diners send protocol-specific feedback to the restaurant instead of (not in place of their right to) public reviews: "server didn't know if the broth had barley." Restaurants get actionable signal without public flogging; diners get a channel that might actually change things.
- **Pilots.** Restaurant announces a trial GF item → nearby interested diners (wishers, requesters, circle members) get notified → structured feedback during the window → keep/kill, with results visible. This is the collaborative menu-development loop: restaurants get a de-risked test audience; diners get a reason to show up and a stake in the outcome.
- **Demand dashboard — density-gated.** Aggregates (views, wishes, covers, top requests, comparable-place benchmarks) unlock per metro only after ≥N active diners (default 150). A demand signal of "3 people" is worse than silence — it must never undercut the pitch.

### 8.2 AI Mode features

- **Menu gap analysis** (`claude-sonnet-4-6`) — the marquee restaurant tool. Input: their menu (photo or text) + cuisine. Output: items that are one substitution or protocol change away from safely GF, what each requires (ingredient swap vs. dedicated equipment vs. training), rough difficulty tiers, and which changes map to the place's actual top diner requests. Attacks "only 1–2 items" at the source. Advisory framing: an expansion playbook, never a certification.
- **Demand report drafting** (`claude-haiku-4-5`): turns dashboard aggregates into a plain-language monthly summary a GM can forward to an owner.
- **Feedback synthesis** (`claude-haiku-4-5`): clusters private feedback into themes with anonymized, paraphrased examples (k ≥ 5 before a theme surfaces).
- **Celiac-safe playbook** (P1): cuisine-specific onboarding guide for newly claimed restaurants.

### 8.3 Trust guardrails (non-negotiable)

Restaurants never pay for placement, ranking, badges, or status — in v1 or ever. Future restaurant revenue, if any, comes from tools (gap analysis, analytics) that have zero effect on how the place renders to diners. Self-reported facts always display in their own tier. A restaurant's presence, claim, or spend never modifies the safety pipeline, which remains exclusively: evidence → celiac confirmation → decay.

## 9. Functional requirements

Core research requirements FR-1 – FR-20 carry over from v0.1 unchanged (seeding, checklists, evidence, decay, scanner, miner, dossiers, spend caps). New:

| ID    | P   | Requirement                                                                                                                                          |
| ----- | --- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-21 | P0  | Accounts; circles with invite links; roles (celiac / ally) per circle; per-member severity profiles.                                                 |
| FR-22 | P0  | Role enforcement: only celiac-role members can set `celiac-confirmed`; `community-verified` requires ≥2 independent celiac confirmations, ≥1 recent. |
| FR-23 | P0  | Shared circle map and co-edited lists with attribution on every change.                                                                              |
| FR-24 | P0  | Delegated research: ally-created draft checklists + evidence queue for per-field celiac confirmation.                                                |
| FR-25 | P0  | Group planner: filter = severity-matched safety AND group appeal (cuisine, price, rating, menu depth ≥ N).                                           |
| FR-26 | P1  | Plans with polls, party roster, decision log; searchable plan history.                                                                               |
| FR-27 | P1  | Activity feed per circle.                                                                                                                            |
| FR-28 | P0  | Wish button carrying party size; per-place and per-metro aggregation into parties + estimated covers.                                                |
| FR-29 | P0  | Menu requests with upvotes; ranked per place; menu-depth indicator surfaced on every place card.                                                     |
| FR-30 | P0  | Restaurant claim flow with ownership verification; self-reported fields rendered in a distinct tier that never affects status.                       |
| FR-31 | P1  | Restaurant updates ("new dedicated fryer") that trigger diner re-verification prompts, never status changes.                                         |
| FR-32 | P1  | Private structured feedback channel diner → restaurant; sender anonymous by default.                                                                 |
| FR-33 | P1  | Pilots: announcement, targeted notifications (wishers/requesters/nearby circles), feedback window, published keep/kill outcome.                      |
| FR-34 | P0  | Demand dashboard for claimed restaurants, aggregate-only, unlocked per metro at ≥N active diners (default 150); minimum k=5 for any displayed count. |
| FR-35 | P1  | AI: group concierge citing only confirmed checklist fields as safety support.                                                                        |
| FR-36 | P1  | AI: menu gap analysis for claimed restaurants, linked to that place's top requests; advisory framing enforced in output template.                    |
| FR-37 | P2  | AI: demand report drafting; feedback synthesis with k ≥ 5 anonymized themes.                                                                         |
| FR-38 | P1  | Moderation basics: report content, rate limits, restaurant-role posts visibly labeled everywhere.                                                    |

## 10. Non-functional requirements

- **Hosted multi-user backend** (this supersedes v0.1's local-first constraint): accounts, sync, offline-tolerant PWA. Personal export (Markdown + GeoJSON) remains one command — the user's data is theirs.
- **Privacy of health-adjacent data.** Severity profiles are visible only inside circles that the member joined, with explicit consent at join. Reaction logs are private to the individual by default (optional circle sharing; **never** visible to restaurants in any form). Restaurants see only k-anonymous aggregates.
- **Role-scoped authorization everywhere.** Restaurant sessions physically cannot read diner identities, circle content, or write to any safety field; enforced at the API layer, not the UI.
- **Respectful integrations.** Overpass fair-use, Nominatim policy, tile-provider terms (unchanged from v0.1).
- **Honest uncertainty.** Unknown and stale states stay visually loud; trust tiers are always distinguishable at a glance, including to colorblind users.
- **Disclaimer surface.** Personal-research framing on every safety render and every AI output; dining decisions remain the diner's.

## 11. Suggested implementation (non-binding)

Next.js PWA + Postgres (e.g., Supabase: auth, row-level security for role scoping, realtime for feeds) + MapLibre GL + Anthropic TS SDK. Row-level security is the natural enforcement point for FR-22 and the restaurant read-wall. The v0.1 local SQLite prototype remains the fastest way to validate the research loop solo before any of this exists; its schema was designed attributable-and-dated precisely so it migrates.

## 12. Milestones (phased — each phase gates the next)

- **Phase 0 — Personal prototype ($0).** v0.1 M1–M2: solo research loop in one metro. _Gate: I actually use it weekly._
- **Phase 1 — Circles.** Accounts, roles, shared map, delegated research, group planner. Seed via 1–2 local celiac support groups (they already keep informal spreadsheets — migrate that trust). _Gate: ≥10 active circles; allies initiate ≥30% of research._
- **Phase 2 — Restaurant loop, manually.** Wishes/requests ship to diners immediately; the dashboard stays dark until the metro density gate (150 active diners). Then hand-recruit ~10 restaurants with a real demand report in hand; run 2–3 pilots concierge-style. _Gate: ≥1 menu item added because of the app._
- **Phase 3 — AI restaurant tools + scale.** Menu gap analysis, demand reports, feedback synthesis; second metro only after the first is dense.

## 13. Success measures

- **Diner north star:** safe meals eaten — visits at verified places with `fine` outcomes; zero `reacted` at `community-verified` places.
- **Circle health:** % of group dining decisions made in-app; ally-initiated research share; time-to-decision for plans ≤ 5 minutes.
- **Supply north star:** **GF menu items added or expanded attributably via the app** (requests fulfilled, pilots kept). Secondary: restaurants claimed, pilots run, request-to-fulfillment rate.
- **Trust:** ≥70% of AI checklist suggestions accepted; zero incidents of self-reported data rendering as verified (this metric must stay at zero, audited).
- **Cost:** AI spend within per-user caps; restaurant AI tools' unit cost tracked from day one.

## 14. Risks & mitigations

- **False sense of safety** (unchanged, still #1): human-only confirmation, verdict-free AI schemas, unknown-defaults-unsafe, decay, `reacted` freezes — now plus corroboration (FR-22) so one hasty confirmation can't mint `community-verified`.
- **Pay-to-play corruption.** Adding a restaurant side creates the incentive that killed trust in incumbent platforms. Mitigation: permanent non-goal on paid placement; revenue only from tools and consumer subs; §8.3 written into the schema, not just policy.
- **Weak or gamed demand signals.** Thin signals undermine the restaurant pitch; inflated ones destroy credibility. Mitigation: density gate, k-anonymity, per-account wish rate limits, party sizes capped at plausible values, dedupe per place per month.
- **Restaurant astroturfing.** Operators posing as diners to self-verify. Mitigation: role-labeled content, restaurant sessions walled off from safety writes (NFR), corroboration requirement, anomaly flags on confirmation patterns.
- **Two-sided cold start.** Mitigation: the phasing _is_ the mitigation — diner side must be independently valuable (Phases 0–1 work with zero restaurants); restaurants are recruited only once there's a real report to show.
- **Ally overreach.** A well-meaning friend marks something safe. Mitigation: structurally impossible (FR-22), and drafts are visually incomplete until confirmed.
- **Privacy breach of health data.** Mitigation: private-by-default reaction logs, k-anonymous aggregates, row-level security, no individual-level restaurant views to leak.
- **Liability** (unchanged): dated verifications, decay, advisory AI framing, disclaimers; add clear ToS before Phase 1 and legal review before Phase 2.

## 15. Open questions

1. Community-verified threshold: is 2 confirmations + recency right, or should high-traffic places require 3?
2. Density gate default: 150 active diners per metro — validate against what makes a credible covers number.
3. Wish integrity: should allies' wishes count party size the same as celiacs', or weight differently?
4. Restaurant monetization timing: free through Phase 2 pilots; when (if ever) do gap-analysis tools become paid?
5. Should `avoid` places be visible to circles only, or public with reasons (defamation exposure — legal input needed)?
6. Feedback channel: strictly private, or optional public resolution notes ("restaurant responded and fixed X")?
7. Multi-celiac circles: whose severity governs the group planner default — strictest member?

---

## Appendix A — Circle & role permission matrix

Legend: ✓ allowed · ✗ not possible · **draft** = creates unconfirmed content · **—** not applicable. "AI" covers every Claude-powered feature, in any mode.

| Capability                                              | Celiac                                | Ally                     | Restaurant                                          | AI                                                                                    |
| ------------------------------------------------------- | ------------------------------------- | ------------------------ | --------------------------------------------------- | ------------------------------------------------------------------------------------- |
| View circle map, lists, plans, feed                     | ✓                                     | ✓                        | ✗                                                   | —                                                                                     |
| Add places, links, evidence, notes                      | ✓                                     | ✓                        | Own place → self-reported tier only                 | Suggest only, every claim cited                                                       |
| Fill safety-checklist fields                            | ✓                                     | **Draft** only           | Own place, self-reported tier only                  | Suggest only, per field, cited                                                        |
| Confirm a checklist field (`celiac-confirmed`)          | ✓                                     | ✗                        | ✗                                                   | ✗ (no such field in any AI schema)                                                    |
| Set place status (`verified` / `stale` / `avoid`)       | ✗                                     | ✗                        | ✗                                                   | ✗ — status is **computed** from confirmations + decay + reactions; no actor writes it |
| Create shared lists & plans, vote in polls              | ✓                                     | ✓                        | ✗                                                   | Drafts plan briefs                                                                    |
| Invite members / assign roles (admin flag, either role) | Admin ✓                               | Admin ✓                  | ✗                                                   | ✗                                                                                     |
| Log own visits & outcomes                               | ✓                                     | ✓                        | ✗                                                   | ✗                                                                                     |
| Create a wish (carries party size)                      | ✓                                     | ✓ (weighting: OQ-3)      | ✗                                                   | ✗                                                                                     |
| Create / upvote menu requests                           | ✓                                     | ✓                        | ✗ (may respond, labeled)                            | ✗                                                                                     |
| Post updates, answer requests & questionnaire           | ✗                                     | ✗                        | ✓ own place, always role-labeled                    | Drafts replies for restaurant review                                                  |
| View demand dashboard                                   | Public request list only              | Public request list only | ✓ own place · aggregates only · k ≥ 5 · metro-gated | Drafts reports from aggregates                                                        |
| Send private feedback to a restaurant                   | ✓ (anonymous by default)              | ✓                        | Receives only; sender hidden                        | Synthesizes themes at k ≥ 5                                                           |
| Run a pilot / join a pilot                              | Join                                  | Join                     | Run (own place)                                     | Drafts pilot copy                                                                     |
| View a member's severity profile                        | In-circle, with that member's consent | Same                     | ✗ never                                             | Used only in that member's own requests                                               |
| View reaction logs                                      | Owner only (opt-in circle share)      | Owner only               | ✗ never, in any form                                | Never included in restaurant-facing output                                            |

**Enforcement notes**

1. **Status is computed, never written.** No API route exists to set a place's status; it derives from confirmation records, the decay clock, and `reacted` freezes. This is how "no one can buy or fake verified" becomes architecture instead of policy.
2. **Celiac role is self-attested severity at circle join.** Circle admins manage membership and lists but cannot grant or exercise safety confirmation — the admin flag and the celiac role are deliberately orthogonal.
3. **The restaurant read-wall lives in the database layer** (row-level security), not the UI: a restaurant session physically cannot select diner identities, circle content, severity profiles, or reaction data.
4. **AI schemas make violations unrepresentable.** Suggestion and citation fields exist; confirmation, verdict, and rating fields do not.
5. **Every restaurant-visible number passes the k ≥ 5 filter before render**, including inside AI-drafted reports and feedback themes.
