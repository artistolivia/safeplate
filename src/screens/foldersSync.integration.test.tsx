import { fireEvent, screen } from '@testing-library/react-native';
import React from 'react';

import { CircleScreen } from './CircleScreen';
import { PlaceDetailScreen } from './PlaceDetailScreen';
import { renderWithProviders } from '@/test-utils/renderWithProviders';

/**
 * Regression test for a real bug: CircleScreen used to read the static
 * `CIRCLE.lists` seed directly instead of the shared FoldersContext, so a
 * folder created from a place's "Save to a folder" section would never show
 * up on the Circle tab — two data sources pretending to be one. Both screens
 * must be mounted under the same provider tree (not two separate renders)
 * for this to actually exercise shared state.
 */
describe('folders stay in sync between PlaceDetailScreen and CircleScreen', () => {
  it('shows a folder created on the place screen on the circle screen too', async () => {
    await renderWithProviders(
      <>
        <PlaceDetailScreen placeId="atoboy" />
        <CircleScreen />
      </>,
      { initialUserId: 'u-maya' },
    );

    await fireEvent.changeText(screen.getByTestId('new-folder-input'), 'Work dinners');
    await fireEvent.press(screen.getByTestId('create-folder-submit'));

    // The new folder now appears under the Circle tab's "Shared lists" card,
    // with the place already saved into it. "Atoboy" now matches twice: the
    // place screen's own title, and the new folder's saved item.
    expect(screen.getByText('Work dinners')).toBeTruthy();
    expect(screen.getAllByText('Atoboy').length).toBe(2);
  });
});
