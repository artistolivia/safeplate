import { render, screen } from '@testing-library/react-native';
import React from 'react';

import { StepList } from './StepList';

describe('StepList', () => {
  it('numbers each step and renders its title, body, and CTA', async () => {
    await render(
      <StepList
        steps={[
          {
            title: 'Complete your self-reported profile',
            body: 'About 10 minutes.',
            cta: 'Start profile',
          },
          { title: 'Pilot one gluten-free item', body: 'Announce a trial.', cta: 'Plan a pilot' },
        ]}
      />,
    );
    expect(screen.getByText('1')).toBeTruthy();
    expect(screen.getByText('2')).toBeTruthy();
    expect(screen.getByText('Complete your self-reported profile')).toBeTruthy();
    expect(screen.getByText('About 10 minutes.')).toBeTruthy();
    expect(screen.getByText('Start profile')).toBeTruthy();
    expect(screen.getByText('Plan a pilot')).toBeTruthy();
  });
});
