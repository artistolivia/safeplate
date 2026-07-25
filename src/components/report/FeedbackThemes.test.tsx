import { render, screen } from '@testing-library/react-native';
import React from 'react';

import { FeedbackThemes } from './FeedbackThemes';

describe('FeedbackThemes', () => {
  it('renders count, name, and paraphrased example for each theme', async () => {
    await render(
      <FeedbackThemes
        themes={[
          {
            count: 9,
            name: 'The group default is "somewhere else"',
            example: "Our friend can't risk it here.",
          },
        ]}
      />,
    );
    expect(screen.getByText('9 notes')).toBeTruthy();
    expect(screen.getByText('The group default is "somewhere else"')).toBeTruthy();
    expect(screen.getByText(/Our friend can.t risk it here\./)).toBeTruthy();
    expect(screen.getByText(/paraphrased/)).toBeTruthy();
  });
});
