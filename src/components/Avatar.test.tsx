import { render, screen } from '@testing-library/react-native';
import React from 'react';

import { Avatar } from './Avatar';

describe('Avatar', () => {
  it('renders the emoji', async () => {
    await render(<Avatar emoji="🌾" />);
    expect(screen.getByText('🌾')).toBeTruthy();
  });

  it('accepts a custom size without throwing', async () => {
    await render(<Avatar emoji="🤝" size={20} />);
    expect(screen.getByText('🤝')).toBeTruthy();
  });
});
