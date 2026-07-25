import type { SafetyField } from '@/types';

/**
 * Ally-researched (draft) checklist fields for a handful of real NYC seed
 * places, keyed by place id. Answers "which restaurants have checklist
 * info" concretely for real data, not just the fictional demo set — but
 * every value here is restructured straight from that restaurant's own
 * `research.gfOptions` / `kitchenNotes` in nycRestaurantWeekData.js /
 * nycGlutenFreeData.js, not new information.
 *
 * These stay at the `ally-researched` tier deliberately: an ally reading a
 * public write-up and copying it into a draft field is exactly what PRD
 * §7.1 "Delegated research" describes. No one here has eaten at these
 * places and confirmed anything in person, so `confirmations` stays empty
 * and computed status stays `unknown` — a draft checklist, however
 * detailed, still can't move the needle on its own (PRD §1 design
 * principle 1). That gap between "reads great" and "verified" is the
 * point: it's the same gap the fictional demo places (green-table) show,
 * just with real restaurant content this time.
 */
export const DRAFT_CHECKLISTS: Record<string, SafetyField[]> = {
  'maison-passerelle': [
    {
      key: 'menu-design',
      label: 'Overall menu design',
      value:
        'Entire prix-fixe/tasting menu is gluten- and dairy-free by design — not a substitution, the whole concept (Chef Gregory Gourdet).',
      tier: 'ally-researched',
      sourceUserId: 'u-sam',
      date: '2027-03-11',
    },
    {
      key: 'fries-seasoning',
      label: 'Fries seasoning',
      value:
        'A malt-vinegar seasoning is added to fries after frying — can reportedly be requested on the side to avoid cross-contact.',
      tier: 'ally-researched',
      sourceUserId: 'u-sam',
      date: '2027-03-11',
    },
  ],
  'senza-gluten': [
    {
      key: 'kitchen-setup',
      label: 'Kitchen setup',
      value:
        'Restaurant states the entire kitchen is gluten-free — no shared equipment with wheat-based cooking.',
      tier: 'ally-researched',
      sourceUserId: 'u-jordan',
      date: '2027-03-13',
    },
    {
      key: 'pasta',
      label: 'Pasta',
      value: 'Handmade in-house with a gluten-free flour blend.',
      tier: 'ally-researched',
      sourceUserId: 'u-jordan',
      date: '2027-03-13',
    },
  ],
  wild: [
    {
      key: 'kitchen-setup',
      label: 'Kitchen setup',
      value:
        'Restaurant states the kitchen is 100% gluten-free — no wheat products handled on site.',
      tier: 'ally-researched',
      sourceUserId: 'u-sam',
      date: '2027-03-09',
    },
    {
      key: 'menu-range',
      label: 'Menu range',
      value:
        'Full comfort-food menu (pizza, pasta, burgers) made without wheat, per multiple independent GF guides.',
      tier: 'ally-researched',
      sourceUserId: 'u-sam',
      date: '2027-03-09',
    },
  ],
  dhamaka: [
    {
      key: 'fryer',
      label: 'Fryer',
      value: 'Reportedly has a dedicated gluten-free fryer, separate from general frying.',
      tier: 'ally-researched',
      sourceUserId: 'u-jordan',
      date: '2027-03-15',
    },
    {
      key: 'known-exception',
      label: 'Known exception',
      value:
        'One dish — cooked in coconut sealed with bread — reportedly cannot be made celiac-friendly. Ask which one before ordering.',
      tier: 'ally-researched',
      sourceUserId: 'u-jordan',
      date: '2027-03-15',
    },
  ],
  'friedman-s': [
    {
      key: 'fryer',
      label: 'Fryer',
      value: 'A dedicated fryer is reportedly used specifically for gluten-free items.',
      tier: 'ally-researched',
      sourceUserId: 'u-sam',
      date: '2027-03-08',
    },
    {
      key: 'plate-flagging',
      label: 'Plate flagging',
      value: 'GF dishes are reportedly flagged when they reach the table, per multiple reviewers.',
      tier: 'ally-researched',
      sourceUserId: 'u-sam',
      date: '2027-03-08',
    },
  ],
};
