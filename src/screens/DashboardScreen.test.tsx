import { fireEvent, screen } from '@testing-library/react-native';
import React from 'react';

import { DashboardScreen } from './DashboardScreen';
import { mockRouter } from '@/test-utils/expoRouterMock';
import { renderWithProviders } from '@/test-utils/renderWithProviders';

describe('DashboardScreen', () => {
  it("renders the restaurant's density gate, snapshot, and report history for the restaurant role", async () => {
    await renderWithProviders(<DashboardScreen />, { initialUserId: 'u-devon' });
    expect(screen.getByText('Luna Ramen')).toBeTruthy();
    expect(screen.getByText('Unlocked')).toBeTruthy();
    // "March 2027" appears both as the snapshot subtitle and the report row.
    expect(screen.getAllByText('March 2027').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText('June 2026')).toBeTruthy();
    expect(screen.getByText('Community-verified')).toBeTruthy();
    expect(screen.getByText('Pre-verification')).toBeTruthy();
  });

  it('shows a fallback message when the current user has no claimed restaurant', async () => {
    await renderWithProviders(<DashboardScreen />, { initialUserId: 'u-maya' });
    expect(screen.getByText('No claimed restaurant profile for this account.')).toBeTruthy();
  });

  it('navigates to the report screen when a report row is pressed', async () => {
    await renderWithProviders(<DashboardScreen />, { initialUserId: 'u-devon' });
    await fireEvent.press(screen.getByTestId('report-row-dr-2027-03'));
    expect(mockRouter.push).toHaveBeenCalledWith('/report/dr-2027-03');
  });

  it('navigates to the latest report via the "View full report" link', async () => {
    await renderWithProviders(<DashboardScreen />, { initialUserId: 'u-devon' });
    await fireEvent.press(screen.getByTestId('dashboard-view-latest-report'));
    expect(mockRouter.push).toHaveBeenCalledWith('/report/dr-2027-03');
  });
});
