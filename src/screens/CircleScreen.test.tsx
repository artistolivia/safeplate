import { fireEvent, screen } from '@testing-library/react-native';
import React from 'react';

import { CircleScreen } from './CircleScreen';
import { mockRouter } from '@/test-utils/expoRouterMock';
import { renderWithProviders } from '@/test-utils/renderWithProviders';

describe('CircleScreen', () => {
  it('renders the circle name, members, shared lists, and activity feed', async () => {
    await renderWithProviders(<CircleScreen />);
    expect(screen.getByText('The Gluten Detectives')).toBeTruthy();
    expect(screen.getByText('Maya')).toBeTruthy();
    expect(screen.getByText('Date night')).toBeTruthy();
    expect(screen.getByText(/Sam added a menu photo/)).toBeTruthy();
  });

  it('shows the group planner shortlist for verified, deep-menu places', async () => {
    await renderWithProviders(<CircleScreen />);
    // Luna Ramen (6 confirmed items, verified) should clear the >=3 bar. It
    // also appears on the "Date night" shared list, so expect 2 occurrences.
    expect(screen.getAllByText('Luna Ramen').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText('6 items')).toBeTruthy();
  });

  it('navigates to a place when the shortlist row is pressed', async () => {
    await renderWithProviders(<CircleScreen />);
    // The group planner card renders before the shared-lists card, so the
    // first "Luna Ramen" match is the shortlist row.
    await fireEvent.press(screen.getAllByText('Luna Ramen')[0]);
    expect(mockRouter.push).toHaveBeenCalledWith('/place/luna-ramen');
  });
});
