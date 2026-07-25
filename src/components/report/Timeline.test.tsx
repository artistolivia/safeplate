import { render, screen } from '@testing-library/react-native';
import React from 'react';

import { Timeline } from './Timeline';

describe('Timeline', () => {
  it('renders each date and event', async () => {
    await render(
      <Timeline
        items={[
          { date: "Jul '26", what: 'Claimed profile' },
          { date: "Sep '26", what: 'Community-verified after 3 confirmations' },
        ]}
      />,
    );
    expect(screen.getByText("Jul '26")).toBeTruthy();
    expect(screen.getByText('Claimed profile')).toBeTruthy();
    expect(screen.getByText("Sep '26")).toBeTruthy();
    expect(screen.getByText('Community-verified after 3 confirmations')).toBeTruthy();
  });
});
