import { render, screen } from '@testing-library/react-native';
import React from 'react';

import { TrendChart } from './TrendChart';
import type { DemandReport } from '@/types';

describe('TrendChart', () => {
  it('renders a single-series chart without a legend when no visiting data exists', async () => {
    const trend: DemandReport['trend'] = [
      { label: 'Jan', wishing: 12 },
      { label: 'Jun', wishing: 41 },
    ];
    await render(<TrendChart trend={trend} />);
    expect(screen.getByText('Jan')).toBeTruthy();
    expect(screen.getByText('12')).toBeTruthy();
    expect(screen.getByText('41')).toBeTruthy();
    expect(screen.queryByText('Wishing parties')).toBeNull();
  });

  it('renders a dual-series chart with a legend when visiting data exists', async () => {
    const trend: DemandReport['trend'] = [
      { label: 'Oct', wishing: 24, visiting: 31 },
      { label: 'Mar', wishing: 11, visiting: 87 },
    ];
    await render(<TrendChart trend={trend} />);
    expect(screen.getByText('Wishing parties')).toBeTruthy();
    expect(screen.getByText('Parties logging safe visits')).toBeTruthy();
    expect(screen.getByText('24 / 31')).toBeTruthy();
    expect(screen.getByText('11 / 87')).toBeTruthy();
  });
});
