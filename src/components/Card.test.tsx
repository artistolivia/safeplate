import { render, screen } from '@testing-library/react-native';
import React from 'react';
import { Text } from 'react-native';

import { Card } from './Card';

describe('Card', () => {
  it('renders its children', async () => {
    await render(
      <Card>
        <Text>Inside the card</Text>
      </Card>,
    );
    expect(screen.getByText('Inside the card')).toBeTruthy();
  });

  it('accepts an accent color without throwing', async () => {
    await render(
      <Card accentColor="#2E6B4F">
        <Text>Accented</Text>
      </Card>,
    );
    expect(screen.getByText('Accented')).toBeTruthy();
  });
});
