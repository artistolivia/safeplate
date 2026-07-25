import { render, screen } from '@testing-library/react-native';
import React from 'react';

import { CeliacFitScoreCard } from './CeliacFitScoreCard';
import type { FitScoreResult } from '@/domain/celiacFitScore';

const GOOD_RESULT: FitScoreResult = {
  score: 45,
  band: 'good',
  breakdown: {
    confirmedTrust: 28,
    kitchenSignal: 0,
    reviewSentiment: 0,
    menuDepth: 7,
    googleRating: 10,
    foodQuality: 0,
  },
};

const AVOID_RESULT: FitScoreResult = {
  score: 0,
  band: 'avoid',
  breakdown: {
    confirmedTrust: 0,
    kitchenSignal: 15,
    reviewSentiment: 8,
    menuDepth: 7,
    googleRating: 18,
    foodQuality: 12,
  },
};

describe('CeliacFitScoreCard', () => {
  it('shows the permanent disclaimer that this is not a safety rating', async () => {
    await render(<CeliacFitScoreCard result={GOOD_RESULT} />);
    expect(screen.getByText(/it is not a safety rating/)).toBeTruthy();
  });

  it('shows the score, max, and band label', async () => {
    await render(<CeliacFitScoreCard result={GOOD_RESULT} />);
    // "45" and "/100" render as one Text with a nested Text child, so RNTL
    // exposes them as a single combined accessible string.
    expect(screen.getByText('45/100')).toBeTruthy();
    expect(screen.getByText('Encouraging signal')).toBeTruthy();
  });

  it('renders every criterion with its earned and max points, including the new Google review components', async () => {
    await render(<CeliacFitScoreCard result={GOOD_RESULT} />);
    expect(screen.getByText('Confirmed trust')).toBeTruthy();
    expect(screen.getByText('28/40')).toBeTruthy();
    expect(screen.getByText('Confirmed menu depth')).toBeTruthy();
    expect(screen.getByText('7/7')).toBeTruthy();
    expect(screen.getByText('Google rating (credibility-weighted)')).toBeTruthy();
    expect(screen.getByText('10/18')).toBeTruthy();
    expect(screen.getByText('Food quality concern')).toBeTruthy();
    expect(screen.getByText('0/12')).toBeTruthy();
  });

  it('hides the numeric score and zeroes out every criterion for an avoid result', async () => {
    await render(<CeliacFitScoreCard result={AVOID_RESULT} />);
    expect(screen.queryByText(/\/100/)).toBeNull();
    expect(screen.getByText('Avoid — reaction reported')).toBeTruthy();
    // Even though the raw breakdown carries non-zero points (frozen by the
    // override in computeCeliacFitScore), the card must not display them —
    // showing "18/18 Google rating" next to "Avoid" would contradict itself.
    expect(screen.getByText('0/40')).toBeTruthy();
    expect(screen.getByText('0/15')).toBeTruthy();
    expect(screen.getByText('0/8')).toBeTruthy();
    expect(screen.getByText('0/7')).toBeTruthy();
    expect(screen.getByText('0/18')).toBeTruthy();
    expect(screen.getByText('0/12')).toBeTruthy();
  });
});
