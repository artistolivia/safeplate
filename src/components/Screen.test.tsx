import { render, screen } from '@testing-library/react-native';
import React from 'react';
import { Text } from 'react-native';

import { Screen } from './Screen';

describe('Screen', () => {
  it('renders its children inside the scroll container', async () => {
    await render(
      <Screen>
        <Text>Hello SafePlate</Text>
      </Screen>,
    );
    expect(screen.getByText('Hello SafePlate')).toBeTruthy();
    expect(screen.getByTestId('screen-container')).toBeTruthy();
  });

  it('supports a non-scrolling variant', async () => {
    await render(
      <Screen scroll={false}>
        <Text>Static content</Text>
      </Screen>,
    );
    expect(screen.getByText('Static content')).toBeTruthy();
  });
});
