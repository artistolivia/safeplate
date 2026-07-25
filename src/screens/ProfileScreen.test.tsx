import { fireEvent, screen } from '@testing-library/react-native';
import React from 'react';

import { ProfileScreen } from './ProfileScreen';
import { mockRouter } from '@/test-utils/expoRouterMock';
import { renderWithProviders } from '@/test-utils/renderWithProviders';

describe('ProfileScreen', () => {
  it("renders the celiac user's profile, severity, and full capability set", async () => {
    await renderWithProviders(<ProfileScreen />, { initialUserId: 'u-maya' });
    expect(screen.getAllByText('Maya Chen').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Severity profile')).toBeTruthy();
    expect(screen.getByText('Celiac disease')).toBeTruthy();
    expect(screen.getByText('Confirm a checklist field (celiac-confirmed)')).toBeTruthy();
  });

  it("renders the restaurant user's claimed place instead of a severity profile", async () => {
    await renderWithProviders(<ProfileScreen />, { initialUserId: 'u-devon' });
    expect(screen.getByText('Claimed restaurant')).toBeTruthy();
    expect(screen.getByText('Luna Ramen')).toBeTruthy();
    expect(screen.queryByText('Severity profile')).toBeNull();
  });

  it('marks the active profile and lists all three sample profiles', async () => {
    await renderWithProviders(<ProfileScreen />, { initialUserId: 'u-sam' });
    expect(screen.getByText('Active')).toBeTruthy();
    expect(screen.getByTestId('switch-profile-u-maya')).toBeTruthy();
    expect(screen.getByTestId('switch-profile-u-sam')).toBeTruthy();
    expect(screen.getByTestId('switch-profile-u-devon')).toBeTruthy();
  });

  it('switches profile and redirects diners to the map route', async () => {
    await renderWithProviders(<ProfileScreen />, { initialUserId: 'u-devon' });
    await fireEvent.press(screen.getByTestId('switch-profile-u-maya'));
    expect(mockRouter.replace).toHaveBeenCalledWith('/');
    // The screen re-renders for the newly active user.
    expect(screen.getByText('Confirm a checklist field (celiac-confirmed)')).toBeTruthy();
  });

  it('switches profile and redirects restaurants to the dashboard route', async () => {
    await renderWithProviders(<ProfileScreen />, { initialUserId: 'u-maya' });
    await fireEvent.press(screen.getByTestId('switch-profile-u-devon'));
    expect(mockRouter.replace).toHaveBeenCalledWith('/dashboard');
  });
});
