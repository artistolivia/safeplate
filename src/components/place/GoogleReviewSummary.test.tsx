import { render, screen } from '@testing-library/react-native';
import React from 'react';

import { GoogleReviewSummary } from './GoogleReviewSummary';
import type { GoogleReviewData } from '@/types';

describe('GoogleReviewSummary', () => {
  it('renders the rating and review count with a credibility label', async () => {
    const reviews: GoogleReviewData = { rating: 4.5, reviewCount: 660 };
    await render(<GoogleReviewSummary reviews={reviews} />);
    expect(screen.getByText('★ 4.5')).toBeTruthy();
    expect(screen.getByText(/660 reviews/)).toBeTruthy();
    // 660 clears the 500-review "extensively reviewed" tier.
    expect(screen.getByText(/Extensively reviewed/)).toBeTruthy();
  });

  it('labels a thinner sample with a lower-confidence credibility tag', async () => {
    const reviews: GoogleReviewData = { rating: 3.9, reviewCount: 85 };
    await render(<GoogleReviewSummary reviews={reviews} />);
    expect(screen.getByText(/Moderate sample/)).toBeTruthy();
  });

  it('formats large review counts with thousands separators', async () => {
    const reviews: GoogleReviewData = { rating: 4.6, reviewCount: 6000 };
    await render(<GoogleReviewSummary reviews={reviews} />);
    expect(screen.getByText(/6,000 reviews/)).toBeTruthy();
  });

  it('renders nothing about food quality when there is no signal either way', async () => {
    const reviews: GoogleReviewData = { rating: 4.2, reviewCount: 200 };
    await render(<GoogleReviewSummary reviews={reviews} />);
    expect(screen.queryByText(/food quality/i)).toBeNull();
  });

  it('renders a positive food quality line for "none", with no note underneath', async () => {
    const reviews: GoogleReviewData = {
      rating: 4.5,
      reviewCount: 1240,
      foodQualityConcern: 'none',
    };
    await render(<GoogleReviewSummary reviews={reviews} />);
    expect(screen.getByText('No recurring food quality complaints found')).toBeTruthy();
  });

  it('renders the concern label and sourced note for "some"', async () => {
    const reviews: GoogleReviewData = {
      rating: 3.9,
      reviewCount: 85,
      foodQualityConcern: 'some',
      foodQualityNote: 'A handful of reviewers describe the smoothie bowls as inconsistent.',
    };
    await render(<GoogleReviewSummary reviews={reviews} />);
    expect(screen.getByText('Some reviews raise food quality concerns')).toBeTruthy();
    expect(screen.getByText(/smoothie bowls as inconsistent/)).toBeTruthy();
  });

  it('renders the strongest concern label for "frequent"', async () => {
    const reviews: GoogleReviewData = {
      rating: 3.4,
      reviewCount: 210,
      foodQualityConcern: 'frequent',
    };
    await render(<GoogleReviewSummary reviews={reviews} />);
    expect(screen.getByText('Reviews frequently raise food quality concerns')).toBeTruthy();
  });
});
