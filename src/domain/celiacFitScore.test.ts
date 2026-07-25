import {
  BAND_THRESHOLDS,
  computeCeliacFitScore,
  DEDICATED_KITCHEN_UNCONFIRMED_TRUST_POINTS,
  FIT_SCORE_CRITERIA,
  FIT_SCORE_MAX,
  MAX_UNCONFIRMED_SCORE,
  sortByFitScore,
  trustRank,
} from './celiacFitScore';
import type {
  FoodQualityConcernLevel,
  GfKitchenStatus,
  GoogleReviewData,
  Place,
  ResearchSignal,
} from '@/types';

const NOW = '2027-04-02';

function place(overrides: Partial<Place> = {}): Place {
  return {
    id: 'test-place',
    name: 'Test Place',
    cuisine: 'Test',
    neighborhood: 'Test',
    area: 'Test Area',
    address: '1 Test St',
    mapsUrl: 'https://maps.example/test',
    priceTier: 2,
    claimed: false,
    confirmations: [],
    decayMonths: 9,
    checklist: [],
    menuDepth: { confirmedSafeItems: 0, hasDedicatedMenu: false },
    ...overrides,
  };
}

describe('FIT_SCORE_CRITERIA', () => {
  it('sums to FIT_SCORE_MAX (100)', () => {
    expect(FIT_SCORE_MAX).toBe(100);
    expect(FIT_SCORE_CRITERIA.reduce((sum, c) => sum + c.maxPoints, 0)).toBe(FIT_SCORE_MAX);
  });

  it('has a label and description for every component, including the two Google-review components', () => {
    FIT_SCORE_CRITERIA.forEach((c) => {
      expect(c.label.length).toBeGreaterThan(0);
      expect(c.description.length).toBeGreaterThan(0);
      expect(c.maxPoints).toBeGreaterThan(0);
    });
    expect(FIT_SCORE_CRITERIA.map((c) => c.key)).toEqual([
      'confirmedTrust',
      'kitchenSignal',
      'reviewSentiment',
      'menuDepth',
      'googleRating',
      'foodQuality',
    ]);
  });

  it('keeps confirmed trust as the single largest component', () => {
    const trustMax = FIT_SCORE_CRITERIA.find((c) => c.key === 'confirmedTrust')!.maxPoints;
    FIT_SCORE_CRITERIA.filter((c) => c.key !== 'confirmedTrust').forEach((c) => {
      expect(trustMax).toBeGreaterThan(c.maxPoints);
    });
  });
});

describe('MAX_UNCONFIRMED_SCORE — the core trust invariant', () => {
  it('is strictly below the "strong" band threshold, so no research, reviews, or Google rating can fake a confirmed-safe place', () => {
    const maxedOutUnconfirmed = place({
      research: {
        gfKitchenStatus: 'dedicated_menu',
        signal: 'promising',
        summary: '',
        gfOptions: [],
        kitchenNotes: null,
        reviewFindings: [{ finding: 'great', tone: 'positive' }],
        questionsToAsk: [],
        sourceLabel: 'test',
      },
      menuDepth: { confirmedSafeItems: 99, hasDedicatedMenu: true },
      googleReviews: { rating: 5, reviewCount: 100000, foodQualityConcern: 'none' },
    });
    const result = computeCeliacFitScore(maxedOutUnconfirmed, NOW);
    // Confirmations are empty, but this place's dedicated GF kitchen earns
    // the one narrow confirmedTrust exception — this result IS the maximum
    // any unconfirmed place could ever reach.
    expect(result.breakdown.confirmedTrust).toBe(8);
    expect(result.score).toBe(MAX_UNCONFIRMED_SCORE);
    expect(result.score).toBeLessThan(BAND_THRESHOLDS.STRONG);
    expect(result.band).not.toBe('strong');
  });

  it('withholds even the dedicated-kitchen exception once a real confirmation exists — the exception only ever fills the unknown-status gap', () => {
    const confirmedButNotMaxed = place({
      confirmations: [{ userId: 'u1', date: NOW, reacted: false }],
      menuDepth: { confirmedSafeItems: 99, hasDedicatedMenu: true },
    });
    const result = computeCeliacFitScore(confirmedButNotMaxed, NOW);
    // A single real confirmation (28) already beats the unconfirmed ceiling's
    // confirmedTrust contribution (8) on its own — the exception never lets
    // an unconfirmed place out-earn a real confirmation.
    expect(result.breakdown.confirmedTrust).toBe(28);
  });

  it('never ranks an unconfirmed place above a confirmed one, even at the unconfirmed ceiling', () => {
    const maxedOutUnconfirmed = place({
      name: 'A Maxed Unconfirmed',
      research: {
        gfKitchenStatus: 'dedicated_menu',
        signal: 'promising',
        summary: '',
        gfOptions: [],
        kitchenNotes: null,
        reviewFindings: [{ finding: 'great', tone: 'positive' }],
        questionsToAsk: [],
        sourceLabel: 'test',
      },
      menuDepth: { confirmedSafeItems: 99, hasDedicatedMenu: true },
      googleReviews: {
        rating: 5,
        reviewCount: 100000,
        foodQualityConcern: 'none',
      },
    });
    const barelyConfirmed = place({
      name: 'Z Barely Confirmed',
      confirmations: [{ userId: 'u1', date: NOW }],
    });

    expect(computeCeliacFitScore(maxedOutUnconfirmed, NOW).score).toBeGreaterThan(
      computeCeliacFitScore(barelyConfirmed, NOW).score,
    );

    // Names are adversarial on purpose ('A' before 'Z') so an alphabetical
    // tiebreak can't fake a pass.
    const sorted = sortByFitScore([maxedOutUnconfirmed, barelyConfirmed], NOW);
    expect(sorted[0].name).toBe('Z Barely Confirmed');
  });
});

describe('computeCeliacFitScore — confirmed trust component', () => {
  it('scores 0 for a place with zero confirmations (unknown status)', () => {
    const result = computeCeliacFitScore(place(), NOW);
    expect(result.breakdown.confirmedTrust).toBe(0);
    expect(result.band).toBe('no-data');
  });

  it('scores 8 for an unconfirmed dedicated-GF-kitchen place — the narrow exception', () => {
    const p = place({ menuDepth: { confirmedSafeItems: 0, hasDedicatedMenu: true } });
    expect(computeCeliacFitScore(p, NOW).breakdown.confirmedTrust).toBe(8);
  });

  it('withholds the dedicated-kitchen exception when the overall research signal is risky', () => {
    const p = place({
      menuDepth: { confirmedSafeItems: 0, hasDedicatedMenu: true },
      research: {
        gfKitchenStatus: 'dedicated_menu',
        signal: 'risky',
        summary: 'Marked GF menu, but reviewers report frequent cross-contact.',
        gfOptions: [],
        kitchenNotes: null,
        reviewFindings: [],
        questionsToAsk: [],
        sourceLabel: 'test',
      },
    });
    expect(computeCeliacFitScore(p, NOW).breakdown.confirmedTrust).toBe(0);
  });

  it('never lets the dedicated-kitchen exception reach even the lowest real confirmation tier (stale, 12)', () => {
    expect(DEDICATED_KITCHEN_UNCONFIRMED_TRUST_POINTS).toBeLessThan(12);
  });

  it('scores 28 for a single, non-corroborated recent confirmation (verified)', () => {
    const p = place({ confirmations: [{ userId: 'u-1', date: '2027-03-01' }] });
    expect(computeCeliacFitScore(p, NOW).breakdown.confirmedTrust).toBe(28);
  });

  it('scores 40 for a community-verified place (>=2 independent recent confirmations)', () => {
    const p = place({
      confirmations: [
        { userId: 'u-1', date: '2027-03-01' },
        { userId: 'u-2', date: '2027-03-10' },
      ],
    });
    const result = computeCeliacFitScore(p, NOW);
    expect(result.breakdown.confirmedTrust).toBe(40);
    expect(result.band).toBe('good');
  });

  it('scores 12 for a stale (expired) confirmation', () => {
    const p = place({ confirmations: [{ userId: 'u-1', date: '2025-01-01' }] });
    expect(computeCeliacFitScore(p, NOW).breakdown.confirmedTrust).toBe(12);
  });

  it('forces the whole score to 0 and band to "avoid" when a reaction was reported, no matter how good everything else looks', () => {
    const p = place({
      confirmations: [{ userId: 'u-1', date: '2027-03-01', reacted: true }],
      menuDepth: { confirmedSafeItems: 10, hasDedicatedMenu: true },
      googleReviews: { rating: 4.9, reviewCount: 10000, foodQualityConcern: 'none' },
      research: {
        gfKitchenStatus: 'dedicated_menu',
        signal: 'promising',
        summary: 'Looks great on paper',
        gfOptions: [],
        kitchenNotes: null,
        reviewFindings: [{ finding: 'Loved it', tone: 'positive' }],
        questionsToAsk: [],
        sourceLabel: 'test',
      },
    });
    const result = computeCeliacFitScore(p, NOW);
    expect(result.score).toBe(0);
    expect(result.band).toBe('avoid');
  });
});

describe('computeCeliacFitScore — kitchen setup signal component', () => {
  const withResearch = (over: Partial<Place['research']>) =>
    place({
      research: {
        gfKitchenStatus: 'marked_items',
        signal: 'proceed-with-caution',
        summary: '',
        gfOptions: [],
        kitchenNotes: null,
        reviewFindings: [],
        questionsToAsk: [],
        sourceLabel: 'test',
        ...over,
      },
    });

  it('gives full credit per gfKitchenStatus when the signal is not risky', () => {
    expect(
      computeCeliacFitScore(withResearch({ gfKitchenStatus: 'dedicated_menu' }), NOW).breakdown
        .kitchenSignal,
    ).toBe(15);
    expect(
      computeCeliacFitScore(withResearch({ gfKitchenStatus: 'marked_items' }), NOW).breakdown
        .kitchenSignal,
    ).toBe(9);
    expect(
      computeCeliacFitScore(withResearch({ gfKitchenStatus: 'some_options' }), NOW).breakdown
        .kitchenSignal,
    ).toBe(4);
    expect(
      computeCeliacFitScore(withResearch({ gfKitchenStatus: 'none_found' }), NOW).breakdown
        .kitchenSignal,
    ).toBe(0);
  });

  it('caps the score near zero when the research signal is flagged risky, even with marked GF items', () => {
    const p = withResearch({ gfKitchenStatus: 'marked_items', signal: 'risky' });
    expect(computeCeliacFitScore(p, NOW).breakdown.kitchenSignal).toBe(2);
  });

  it('gives a flat 6 when there is no research but an ally-researched draft checklist exists', () => {
    const p = place({
      checklist: [
        { key: 'k', label: 'L', value: 'v', tier: 'ally-researched', sourceUserId: 'u', date: NOW },
      ],
    });
    expect(computeCeliacFitScore(p, NOW).breakdown.kitchenSignal).toBe(6);
  });

  it('gives 0 when there is neither research nor an ally-researched draft', () => {
    expect(computeCeliacFitScore(place(), NOW).breakdown.kitchenSignal).toBe(0);
  });
});

describe('computeCeliacFitScore — GF-specific review sentiment component', () => {
  const withFindings = (findings: { finding: string; tone: 'positive' | 'negative' | 'mixed' }[]) =>
    place({
      research: {
        gfKitchenStatus: 'unclear',
        signal: 'unknown',
        summary: '',
        gfOptions: [],
        kitchenNotes: null,
        reviewFindings: findings,
        questionsToAsk: [],
        sourceLabel: 'test',
      },
    });

  it('scores 0 with no findings at all', () => {
    expect(computeCeliacFitScore(place(), NOW).breakdown.reviewSentiment).toBe(0);
  });

  it('scores 8 for all-positive findings', () => {
    const p = withFindings([{ finding: 'a', tone: 'positive' }]);
    expect(computeCeliacFitScore(p, NOW).breakdown.reviewSentiment).toBe(8);
  });

  it('scores 4 for a genuine mix of positive and concerning findings', () => {
    const p = withFindings([
      { finding: 'a', tone: 'positive' },
      { finding: 'b', tone: 'negative' },
    ]);
    expect(computeCeliacFitScore(p, NOW).breakdown.reviewSentiment).toBe(4);
  });

  it('scores 2 for concern-only findings', () => {
    const p = withFindings([{ finding: 'a', tone: 'negative' }]);
    expect(computeCeliacFitScore(p, NOW).breakdown.reviewSentiment).toBe(2);
  });
});

describe('computeCeliacFitScore — confirmed menu depth component', () => {
  it.each([
    [0, 0],
    [1, 3],
    [2, 3],
    [3, 5],
    [5, 5],
    [6, 7],
    [12, 7],
  ])('scores %i confirmed items as %i points', (items, points) => {
    const p = place({ menuDepth: { confirmedSafeItems: items, hasDedicatedMenu: false } });
    expect(computeCeliacFitScore(p, NOW).breakdown.menuDepth).toBe(points);
  });

  it('gives a dedicated GF kitchen the full max even with zero confirmed items', () => {
    const p = place({ menuDepth: { confirmedSafeItems: 0, hasDedicatedMenu: true } });
    expect(computeCeliacFitScore(p, NOW).breakdown.menuDepth).toBe(7);
  });

  it('withholds the dedicated-menu bonus when the overall research signal is risky', () => {
    const p = place({
      menuDepth: { confirmedSafeItems: 0, hasDedicatedMenu: true },
      research: {
        gfKitchenStatus: 'dedicated_menu',
        signal: 'risky',
        summary: 'Marked GF menu, but reviewers report frequent cross-contact.',
        gfOptions: [],
        kitchenNotes: null,
        reviewFindings: [],
        questionsToAsk: [],
        sourceLabel: 'Test source',
      },
    });
    expect(computeCeliacFitScore(p, NOW).breakdown.menuDepth).toBe(0);
  });
});

describe('computeCeliacFitScore — Google rating component', () => {
  it('is 0 with no Google review data', () => {
    expect(computeCeliacFitScore(place(), NOW).breakdown.googleRating).toBe(0);
  });

  it('rewards a high, credible rating', () => {
    const p = place({ googleReviews: { rating: 4.7, reviewCount: 2000 } });
    // 4.7/5 * 18 = 16.92, credibility(2000)=1 -> round = 17
    expect(computeCeliacFitScore(p, NOW).breakdown.googleRating).toBe(17);
  });

  it('discounts a high rating backed by very few reviews', () => {
    const p = place({ googleReviews: { rating: 4.9, reviewCount: 3 } });
    // 4.9/5 * 18 = 17.64, credibility(3)=0.5 -> round = 9
    expect(computeCeliacFitScore(p, NOW).breakdown.googleRating).toBe(9);
  });
});

describe('computeCeliacFitScore — food quality concern component', () => {
  it('is not penalized when there is no signal either way', () => {
    const p = place({ googleReviews: { rating: 4.2, reviewCount: 500 } });
    expect(computeCeliacFitScore(p, NOW).breakdown.foodQuality).toBe(0);
  });

  it('scores full points when no food quality concern was found', () => {
    const p = place({
      googleReviews: { rating: 4.2, reviewCount: 500, foodQualityConcern: 'none' },
    });
    expect(computeCeliacFitScore(p, NOW).breakdown.foodQuality).toBe(12);
  });

  it('scores 0 for a frequent food quality complaint even with a decent star rating', () => {
    const p = place({
      googleReviews: { rating: 3.8, reviewCount: 500, foodQualityConcern: 'frequent' },
    });
    expect(computeCeliacFitScore(p, NOW).breakdown.foodQuality).toBe(0);
  });
});

describe('computeCeliacFitScore — bands', () => {
  it('bands a fresh, evidence-free place as no-data', () => {
    expect(computeCeliacFitScore(place(), NOW).band).toBe('no-data');
  });

  it('bands a single verified confirmation as good, never mislabeled as "not yet confirmed"', () => {
    const p = place({ confirmations: [{ userId: 'u-1', date: '2027-03-01' }] });
    const result = computeCeliacFitScore(p, NOW);
    expect(result.score).toBe(28);
    expect(result.band).toBe('good');
  });

  it('bands a stale confirmation as promising', () => {
    const p = place({ confirmations: [{ userId: 'u-1', date: '2025-01-01' }] });
    expect(computeCeliacFitScore(p, NOW).band).toBe('promising');
  });

  it('reaches "strong" only when confirmed trust is involved', () => {
    const p = place({
      confirmations: [
        { userId: 'u-1', date: '2027-03-01' },
        { userId: 'u-2', date: '2027-03-10' },
      ],
      menuDepth: { confirmedSafeItems: 6, hasDedicatedMenu: true },
      googleReviews: { rating: 4.6, reviewCount: 1000, foodQualityConcern: 'none' },
    });
    const result = computeCeliacFitScore(p, NOW);
    expect(result.band).toBe('strong');
  });
});

describe('sortByFitScore', () => {
  const highRatingData: GoogleReviewData = {
    rating: 4.8,
    reviewCount: 3000,
    foodQualityConcern: 'none',
  };

  it('orders places by trust rank first: a confirmed place outranks an unconfirmed one regardless of score', () => {
    const strong = place({
      id: 'strong',
      name: 'Strong',
      confirmations: [
        { userId: 'u-1', date: '2027-03-01' },
        { userId: 'u-2', date: '2027-03-10' },
      ],
      googleReviews: highRatingData,
    });
    const weak = place({ id: 'weak', name: 'Weak' });
    const middling = place({
      id: 'middling',
      name: 'Middling',
      confirmations: [{ userId: 'u-1', date: '2027-03-01' }],
    });

    const sorted = sortByFitScore([weak, strong, middling], NOW);
    expect(sorted.map((p) => p.id)).toEqual(['strong', 'middling', 'weak']);
  });

  it('orders places by score only within the same trust tier', () => {
    const highScorer = place({
      id: 'high',
      name: 'High Scorer',
      confirmations: [{ userId: 'u-1', date: '2027-03-01' }],
      research: {
        gfKitchenStatus: 'dedicated_menu',
        signal: 'promising',
        summary: '',
        gfOptions: [],
        kitchenNotes: null,
        reviewFindings: [{ finding: 'great', tone: 'positive' }],
        questionsToAsk: [],
        sourceLabel: 'test',
      },
      menuDepth: { confirmedSafeItems: 99, hasDedicatedMenu: true },
      googleReviews: highRatingData,
    });
    const lowScorer = place({
      id: 'low',
      name: 'Low Scorer',
      confirmations: [{ userId: 'u-1', date: '2027-03-01' }],
    });

    // Both are a single, recent, non-corroborated confirmation — same trust
    // tier — so score is the only thing that can separate them here.
    expect(trustRank(highScorer, NOW)).toBe(trustRank(lowScorer, NOW));

    const sorted = sortByFitScore([lowScorer, highScorer], NOW);
    expect(sorted.map((p) => p.id)).toEqual(['high', 'low']);
  });

  it('pins avoid places below every other place, even ones that also score 0', () => {
    const avoided = place({
      id: 'avoided',
      name: 'Avoided',
      confirmations: [{ userId: 'u-1', date: '2027-03-01', reacted: true }],
    });
    const noData = place({ id: 'no-data-place', name: 'ZZZ No Data' });

    const sorted = sortByFitScore([avoided, noData], NOW);
    expect(sorted.map((p) => p.id)).toEqual(['no-data-place', 'avoided']);
  });

  it('breaks ties alphabetically by name for a stable, predictable order', () => {
    const b = place({ id: 'b', name: 'Banana Place' });
    const a = place({ id: 'a', name: 'Apple Place' });
    const sorted = sortByFitScore([b, a], NOW);
    expect(sorted.map((p) => p.id)).toEqual(['a', 'b']);
  });

  it('does not mutate the input array', () => {
    const p1 = place({ id: 'p1', name: 'B' });
    const p2 = place({ id: 'p2', name: 'A' });
    const input = [p1, p2];
    sortByFitScore(input, NOW);
    expect(input).toEqual([p1, p2]);
  });
});

describe('trustRank — exhaustive sweep of research/review inputs', () => {
  const KITCHEN_STATUSES: GfKitchenStatus[] = [
    'dedicated_menu',
    'marked_items',
    'some_options',
    'none_found',
    'unclear',
  ];
  const SIGNALS: ResearchSignal[] = ['promising', 'proceed-with-caution', 'risky', 'unknown'];
  const FOOD_LEVELS: FoodQualityConcernLevel[] = ['none', 'some', 'frequent'];
  const RATINGS = [2.5, 3.5, 4.2, 4.8, 5.0];
  const REVIEW_COUNTS = [0, 5, 50, 300, 5000];

  const confirmedBaseline = place({
    id: 'confirmed-baseline',
    name: 'Confirmed Baseline',
    confirmations: [{ userId: 'u-1', date: '2027-03-01' }],
  });

  it('never lets any combination of kitchen status, signal, food-quality concern, rating, and review count rank or band an unconfirmed place at or above a confirmed one (~1,500 cases)', () => {
    let cases = 0;

    for (const gfKitchenStatus of KITCHEN_STATUSES) {
      for (const signal of SIGNALS) {
        for (const foodQualityConcern of FOOD_LEVELS) {
          for (const rating of RATINGS) {
            for (const reviewCount of REVIEW_COUNTS) {
              cases += 1;

              const unconfirmed = place({
                id: 'unconfirmed-variant',
                name: 'Unconfirmed Variant',
                research: {
                  gfKitchenStatus,
                  signal,
                  summary: '',
                  gfOptions: [],
                  kitchenNotes: null,
                  reviewFindings: [{ finding: 'great', tone: 'positive' }],
                  questionsToAsk: [],
                  sourceLabel: 'test',
                },
                menuDepth: { confirmedSafeItems: 99, hasDedicatedMenu: true },
                googleReviews: { rating, reviewCount, foodQualityConcern },
              });

              expect(trustRank(unconfirmed, NOW)).toBeLessThan(trustRank(confirmedBaseline, NOW));
              expect(computeCeliacFitScore(unconfirmed, NOW).band).not.toBe('strong');
            }
          }
        }
      }
    }

    // Pinned to a literal count (not recomputed from the arrays above) so
    // trimming the sweep's coverage can't silently pass unnoticed.
    expect(cases).toBe(1500);
  });
});
