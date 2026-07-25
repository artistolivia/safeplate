import { render, screen } from '@testing-library/react-native';
import React from 'react';

import { MenuDepthList } from './MenuDepthList';

describe('MenuDepthList', () => {
  it('renders every item name and meta', async () => {
    await render(
      <MenuDepthList
        items={[
          { name: 'Shoyu ramen · rice noodles, tamari broth', meta: "pilot Aug '26 → kept" },
          { name: 'Spicy miso ramen · rice noodles', meta: "added Nov '26" },
        ]}
      />,
    );
    expect(screen.getByText('Shoyu ramen · rice noodles, tamari broth')).toBeTruthy();
    expect(screen.getByText("pilot Aug '26 → kept")).toBeTruthy();
    expect(screen.getByText('Spicy miso ramen · rice noodles')).toBeTruthy();
    expect(screen.getByText("added Nov '26")).toBeTruthy();
  });
});
