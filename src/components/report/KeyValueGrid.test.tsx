import { render, screen } from '@testing-library/react-native';
import React from 'react';

import { KeyValueGrid } from './KeyValueGrid';

describe('KeyValueGrid', () => {
  it('renders every label and value', async () => {
    await render(
      <KeyValueGrid
        items={[
          { label: 'Status', value: 'Unknown', valueColor: '#B4552D' },
          { label: 'Open requests', value: '4' },
        ]}
      />,
    );
    expect(screen.getByText('Status')).toBeTruthy();
    expect(screen.getByText('Unknown')).toBeTruthy();
    expect(screen.getByText('Open requests')).toBeTruthy();
    expect(screen.getByText('4')).toBeTruthy();
  });

  it('accepts a custom accent color without throwing', async () => {
    await render(<KeyValueGrid items={[{ label: 'A', value: 'B' }]} accentColor="#2E6B4F" />);
    expect(screen.getByText('A')).toBeTruthy();
  });
});
