import { render, screen } from '@testing-library/react-native';
import React from 'react';

import { MetricGrid } from './MetricGrid';

describe('MetricGrid', () => {
  it('renders every metric value and label', async () => {
    await render(
      <MetricGrid
        metrics={[
          { value: '3', label: 'comparable noodle shops' },
          { value: '9/mo', label: 'median wishing parties' },
        ]}
      />,
    );
    expect(screen.getByText('3')).toBeTruthy();
    expect(screen.getByText('comparable noodle shops')).toBeTruthy();
    expect(screen.getByText('9/mo')).toBeTruthy();
    expect(screen.getByText('median wishing parties')).toBeTruthy();
  });
});
