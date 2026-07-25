import { screen } from '@testing-library/react-native';
import React from 'react';

import { DemandReportScreen } from './DemandReportScreen';
import { renderWithProviders } from '@/test-utils/renderWithProviders';

describe('DemandReportScreen', () => {
  it('renders the unverified (pre-verification) report sections', async () => {
    await renderWithProviders(<DemandReportScreen reportId="dr-2026-06" />);
    expect(screen.getByText('Luna Ramen, Elmwood District')).toBeTruthy();
    // "41" appears both as the party-math figure and the June trend bar value.
    expect(screen.getAllByText('41').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText('What they asked for, ranked')).toBeTruthy();
    expect(screen.getByText('How you compare')).toBeTruthy();
    expect(screen.getByText('Private feedback, in themes')).toBeTruthy();
    expect(screen.getByText('Your listing today')).toBeTruthy();
    expect(screen.getByText('Three ways to convert this demand')).toBeTruthy();
    // Verified-only sections must not render.
    expect(screen.queryByText('Your safety record — and its clock')).toBeNull();
    expect(screen.queryByText('Your year on SafePlate')).toBeNull();
    expect(screen.queryByText('Community-verified')).toBeNull();
  });

  it('renders the verified (post-verification) report sections', async () => {
    await renderWithProviders(<DemandReportScreen reportId="dr-2027-03" />);
    expect(screen.getByText('Community-verified')).toBeTruthy();
    expect(screen.getByText('Wishes became visits')).toBeTruthy();
    expect(screen.getByText(/Your safety record/)).toBeTruthy();
    expect(screen.getByText(/Menu depth: 6 confirmed-safe items/)).toBeTruthy();
    expect(screen.getByText('The table effect')).toBeTruthy();
    expect(screen.getByText('Still on the wishlist')).toBeTruthy();
    expect(screen.getByText('Your year on SafePlate')).toBeTruthy();
    // Unverified-only sections must not render.
    expect(screen.queryByText('Your listing today')).toBeNull();
    expect(screen.queryByText('Three ways to convert this demand')).toBeNull();
    expect(screen.queryByText('How you compare')).toBeNull();
  });

  it('renders a fallback message for an unknown report id', async () => {
    await renderWithProviders(<DemandReportScreen reportId="does-not-exist" />);
    expect(screen.getByText("We couldn't find that report.")).toBeTruthy();
  });
});
