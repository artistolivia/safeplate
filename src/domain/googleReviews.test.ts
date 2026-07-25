import {
  ratingToPoints,
  reviewCredibility,
  reviewCredibilityLabel,
  scoreFoodQualityConcern,
  scoreGoogleRating,
} from './googleReviews';
import type { GoogleReviewData } from '@/types';

describe('reviewCredibility', () => {
  it('returns 0 for zero (or negative) reviews — no signal at all', () => {
    expect(reviewCredibility(0)).toBe(0);
    expect(reviewCredibility(-5)).toBe(0);
  });

  it('returns 0.5 for a thin sample (1–19 reviews)', () => {
    expect(reviewCredibility(1)).toBe(0.5);
    expect(reviewCredibility(19)).toBe(0.5);
  });

  it('returns 0.75 for 20–99 reviews', () => {
    expect(reviewCredibility(20)).toBe(0.75);
    expect(reviewCredibility(99)).toBe(0.75);
  });

  it('returns 0.9 for 100–499 reviews', () => {
    expect(reviewCredibility(100)).toBe(0.9);
    expect(reviewCredibility(499)).toBe(0.9);
  });

  it('returns 1.0 for 500+ reviews — take the rating at face value', () => {
    expect(reviewCredibility(500)).toBe(1);
    expect(reviewCredibility(50000)).toBe(1);
  });

  it('is monotonically non-decreasing as review count grows — more reviews never hurts credibility', () => {
    const counts = [0, 1, 19, 20, 99, 100, 499, 500, 5000];
    const values = counts.map(reviewCredibility);
    for (let i = 1; i < values.length; i++) {
      expect(values[i]).toBeGreaterThanOrEqual(values[i - 1]);
    }
  });
});

describe('reviewCredibilityLabel', () => {
  it.each([
    [0, 'No reviews yet'],
    [1, 'Thin sample — weigh cautiously'],
    [19, 'Thin sample — weigh cautiously'],
    [20, 'Moderate sample'],
    [99, 'Moderate sample'],
    [100, 'Well-established'],
    [499, 'Well-established'],
    [500, 'Extensively reviewed'],
    [5000, 'Extensively reviewed'],
  ])('labels %i reviews as %s', (count, label) => {
    expect(reviewCredibilityLabel(count)).toBe(label);
  });
});

describe('ratingToPoints', () => {
  it('maps a 5-star rating to the full max', () => {
    expect(ratingToPoints(5, 18)).toBe(18);
  });

  it('maps a 0-star rating to 0', () => {
    expect(ratingToPoints(0, 18)).toBe(0);
  });

  it('maps a mid rating proportionally', () => {
    expect(ratingToPoints(2.5, 18)).toBe(9);
  });

  it('clamps out-of-range ratings instead of over/under-shooting', () => {
    expect(ratingToPoints(6, 18)).toBe(18);
    expect(ratingToPoints(-1, 18)).toBe(0);
  });
});

describe('scoreGoogleRating', () => {
  it('scores 0 when there is no Google review data at all', () => {
    expect(scoreGoogleRating(undefined, 18)).toBe(0);
  });

  it('scores near-zero for a high rating backed by almost no reviews — credibility does its job', () => {
    const thin: GoogleReviewData = { rating: 5, reviewCount: 2 };
    // 5/5 * 18 = 18, credibility(2) = 0.5 → 9
    expect(scoreGoogleRating(thin, 18)).toBe(9);
  });

  it('scores a high rating near the max once backed by a large review count', () => {
    const wellReviewed: GoogleReviewData = { rating: 4.8, reviewCount: 3000 };
    // 4.8/5 * 18 = 17.28, credibility(3000) = 1 → round(17.28) = 17
    expect(scoreGoogleRating(wellReviewed, 18)).toBe(17);
  });

  it('a lower rating with a huge sample can outscore a higher rating with a tiny one', () => {
    const highButThin: GoogleReviewData = { rating: 5, reviewCount: 3 };
    const lowerButCredible: GoogleReviewData = { rating: 4.2, reviewCount: 4000 };
    const thinScore = scoreGoogleRating(highButThin, 18);
    const credibleScore = scoreGoogleRating(lowerButCredible, 18);
    expect(credibleScore).toBeGreaterThan(thinScore);
  });
});

describe('scoreFoodQualityConcern', () => {
  it('scores 0 when there is no signal either way (not a penalty)', () => {
    expect(scoreFoodQualityConcern(undefined, 12)).toBe(0);
    expect(scoreFoodQualityConcern({ rating: 4.5, reviewCount: 100 }, 12)).toBe(0);
  });

  it('scores the full max when no food quality concern was found', () => {
    const data: GoogleReviewData = { rating: 4.5, reviewCount: 100, foodQualityConcern: 'none' };
    expect(scoreFoodQualityConcern(data, 12)).toBe(12);
  });

  it('scores a partial amount for an occasional concern', () => {
    const data: GoogleReviewData = { rating: 4.0, reviewCount: 100, foodQualityConcern: 'some' };
    expect(scoreFoodQualityConcern(data, 12)).toBe(5);
  });

  it('scores 0 for a frequent, recurring concern', () => {
    const data: GoogleReviewData = {
      rating: 3.2,
      reviewCount: 100,
      foodQualityConcern: 'frequent',
    };
    expect(scoreFoodQualityConcern(data, 12)).toBe(0);
  });
});
