import { render, screen } from '@testing-library/react-native';
import React from 'react';

import { WishDemand } from './WishDemand';
import type { Wish } from '@/types';

function makeWishes(count: number, partySize = 2): Wish[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `w${i}`,
    placeId: 'p',
    userId: `u${i}`,
    partySize,
    date: '2027-01-01',
  }));
}

describe('WishDemand', () => {
  it('shows an honest "not enough signal" state below k=5', async () => {
    await render(<WishDemand wishes={makeWishes(2)} />);
    expect(screen.getByText(/Not enough signal yet/)).toBeTruthy();
  });

  it('renders zero wishes as the not-enough-signal state', async () => {
    await render(<WishDemand wishes={[]} />);
    expect(screen.getByText(/Not enough signal yet/)).toBeTruthy();
  });

  it('renders the aggregate once the k >= 5 gate clears', async () => {
    await render(<WishDemand wishes={makeWishes(6, 3)} />);
    expect(screen.getByText('6')).toBeTruthy();
    expect(screen.getByText(/parties have wished for safe options here/)).toBeTruthy();
  });

  it('renders covers alongside the party count', async () => {
    await render(<WishDemand wishes={makeWishes(5, 1)} />);
    expect(screen.getByText('5')).toBeTruthy();
    expect(screen.getByText(/~5 covers/)).toBeTruthy();
  });
});
