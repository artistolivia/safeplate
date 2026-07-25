import { render, screen } from '@testing-library/react-native';
import React from 'react';

import { FitScoreBadge } from './FitScoreBadge';

describe('FitScoreBadge', () => {
  it('renders the numeric score alongside the band label', async () => {
    await render(<FitScoreBadge score={72} band="strong" />);
    expect(screen.getByText('72/100 · Strong fit — celiac-confirmed')).toBeTruthy();
  });

  it('renders the "no-data" band with a 0 score', async () => {
    await render(<FitScoreBadge score={0} band="no-data" />);
    expect(screen.getByText('0/100 · No signal yet')).toBeTruthy();
  });

  it('hides the numeric score for the avoid band, showing only the label', async () => {
    await render(<FitScoreBadge score={0} band="avoid" />);
    expect(screen.getByText('Avoid — reaction reported')).toBeTruthy();
    expect(screen.queryByText(/\/100/)).toBeNull();
  });

  it('sets an accessible label that spells out the score in words', async () => {
    await render(<FitScoreBadge score={45} band="good" />);
    expect(
      screen.getByLabelText('Celiac fit score: 45 out of 100, Encouraging signal'),
    ).toBeTruthy();
  });

  it('sets an accessible label without a score number for avoid', async () => {
    await render(<FitScoreBadge score={0} band="avoid" />);
    expect(screen.getByLabelText('Celiac fit score: Avoid — reaction reported')).toBeTruthy();
  });
});
