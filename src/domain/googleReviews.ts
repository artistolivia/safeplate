import type { FoodQualityConcernLevel, GoogleReviewData } from '@/types';

/**
 * Credibility weighting for a Google star rating: "the higher the number of
 * reviews, the more credible the review score is" turned into an actual
 * multiplier on the rating, not a separate bolted-on point bucket. A 5.0
 * average from 3 reviews and a 4.6 average from 3,000 reviews are not
 * equally trustworthy signals, even though the raw number looks better for
 * the first one.
 *
 * Tiers (reviewCount → confidence):
 *   0 reviews        → 0     (no signal at all)
 *   1–19 reviews      → 0.5   (too thin to lean on much)
 *   20–99 reviews     → 0.75
 *   100–499 reviews   → 0.9
 *   500+ reviews      → 1.0   (large sample, take the rating at face value)
 */
export function reviewCredibility(reviewCount: number): number {
  if (reviewCount <= 0) return 0;
  if (reviewCount < 20) return 0.5;
  if (reviewCount < 100) return 0.75;
  if (reviewCount < 500) return 0.9;
  return 1;
}

/** Plain-language label for a review count, using the same tiers as
 * `reviewCredibility` — for surfacing *why* a rating counts for more or
 * less, not just the raw number. */
export function reviewCredibilityLabel(reviewCount: number): string {
  if (reviewCount <= 0) return 'No reviews yet';
  if (reviewCount < 20) return 'Thin sample — weigh cautiously';
  if (reviewCount < 100) return 'Moderate sample';
  if (reviewCount < 500) return 'Well-established';
  return 'Extensively reviewed';
}

/** The star rating scaled to a 0–maxPoints range, before credibility weighting. */
export function ratingToPoints(rating: number, maxPoints: number): number {
  const clamped = Math.max(0, Math.min(5, rating));
  return (clamped / 5) * maxPoints;
}

/** Full credibility-weighted score for a place's Google rating, 0–maxPoints. */
export function scoreGoogleRating(
  reviews: GoogleReviewData | undefined,
  maxPoints: number,
): number {
  if (!reviews) return 0;
  const raw = ratingToPoints(reviews.rating, maxPoints) * reviewCredibility(reviews.reviewCount);
  return Math.round(raw);
}

const FOOD_QUALITY_POINTS: Record<FoodQualityConcernLevel, number> = {
  none: 1,
  some: 0.4,
  frequent: 0,
};

/** Food-quality-concern score, 0–maxPoints — `undefined` (no signal either
 * way) scores 0 but isn't a penalty, same treatment as an empty
 * `reviewFindings` list elsewhere in the rubric. */
export function scoreFoodQualityConcern(
  reviews: GoogleReviewData | undefined,
  maxPoints: number,
): number {
  const level = reviews?.foodQualityConcern;
  if (!level) return 0;
  return Math.round(FOOD_QUALITY_POINTS[level] * maxPoints);
}
