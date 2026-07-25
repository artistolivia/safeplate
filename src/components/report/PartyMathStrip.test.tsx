import { render, screen } from '@testing-library/react-native';
import React from 'react';

import { PartyMathStrip } from './PartyMathStrip';
import type { DemandReport } from '@/types';

const partyMath: DemandReport['partyMath'] = {
  primaryLabel: 'parties wished for safe options here',
  primaryValue: 41,
  avgSeats: 3.4,
  covers: 138,
  avgTicket: 22,
  estRevenue: 3000,
  note: 'A wish carries party size.',
};

describe('PartyMathStrip', () => {
  it('renders every term of the equation and the note', async () => {
    await render(<PartyMathStrip partyMath={partyMath} emphasisColor="#D98E22" />);
    expect(screen.getByText('41')).toBeTruthy();
    expect(screen.getByText('parties wished for safe options here')).toBeTruthy();
    expect(screen.getByText('3.4')).toBeTruthy();
    expect(screen.getByText('138')).toBeTruthy();
    expect(screen.getByText('$3K')).toBeTruthy();
    expect(screen.getByText('A wish carries party size.')).toBeTruthy();
  });
});
