import { render, screen } from '@testing-library/react-native';
import React from 'react';

import { Chip } from './Chip';

describe('Chip', () => {
  it('renders its label', async () => {
    await render(<Chip label="Metro: 412 active diners" />);
    expect(screen.getByText('Metro: 412 active diners')).toBeTruthy();
  });

  it('renders in emphasis tone without throwing', async () => {
    await render(<Chip label="k >= 5" tone="emphasis" />);
    expect(screen.getByText('k >= 5')).toBeTruthy();
  });
});
