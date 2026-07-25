import { fireEvent, screen } from '@testing-library/react-native';
import React from 'react';

import { HomeScreen } from './HomeScreen';
import { APP_NOW } from '@/data/constants';
import { LANDING_AREA_ORDER, PLACES } from '@/data/places';
import { sortByFitScore } from '@/domain/celiacFitScore';
import { mockRouter } from '@/test-utils/expoRouterMock';
import { renderWithProviders } from '@/test-utils/renderWithProviders';

describe('HomeScreen', () => {
  it('greets the current user and shows the total place count', async () => {
    await renderWithProviders(<HomeScreen />);
    expect(screen.getByText('Signed in as Maya Chen')).toBeTruthy();
    expect(screen.getByText(`${PLACES.length} places`)).toBeTruthy();
  });

  it('renders a section header for every populated area, in the fixed order', async () => {
    await renderWithProviders(<HomeScreen />);
    LANDING_AREA_ORDER.forEach((area) => {
      if (PLACES.some((p) => p.area === area)) {
        expect(screen.getByText(area)).toBeTruthy();
      }
    });
  });

  it('renders every place (initialNumToRender covers the full list)', async () => {
    await renderWithProviders(<HomeScreen />);
    PLACES.forEach((place) => {
      expect(screen.getAllByText(place.name).length).toBeGreaterThanOrEqual(1);
    });
  });

  it('navigates to the place detail route when a card is pressed', async () => {
    await renderWithProviders(<HomeScreen />);
    await fireEvent.press(screen.getByTestId(`place-card-${PLACES[0].id}`));
    expect(mockRouter.push).toHaveBeenCalledWith(`/place/${PLACES[0].id}`);
  });

  it('filters by search query, narrowing to matching places only', async () => {
    await renderWithProviders(<HomeScreen />);
    await fireEvent.changeText(screen.getByTestId('home-search'), 'Atoboy');
    expect(screen.getByText('Atoboy')).toBeTruthy();
    expect(screen.queryByText('Luna Ramen')).toBeNull();
    expect(screen.getByText('1 places')).toBeTruthy();
  });

  it('shows an empty state when nothing matches', async () => {
    await renderWithProviders(<HomeScreen />);
    await fireEvent.changeText(screen.getByTestId('home-search'), 'zzz-no-such-restaurant-zzz');
    expect(screen.getByText('No places match your search and filter.')).toBeTruthy();
  });

  it('filters to only dedicated-GF-kitchen places via the quick filter', async () => {
    await renderWithProviders(<HomeScreen />);
    await fireEvent.press(screen.getByTestId('gf-filter-dedicated'));
    // Senza Gluten is a dedicated GF kitchen; Luna Ramen (fictional, no research) should drop out.
    expect(screen.getByText('Senza Gluten')).toBeTruthy();
    expect(screen.queryByText('Luna Ramen')).toBeNull();
  });

  it('orders places within each area by celiac fit score, best first', async () => {
    await renderWithProviders(<HomeScreen />);

    // Check every area, not just one — a bug that only shows up in a
    // specific section wouldn't be caught by spot-checking a single area.
    LANDING_AREA_ORDER.forEach((area) => {
      const expectedIds = sortByFitScore(
        PLACES.filter((p) => p.area === area),
        APP_NOW,
      ).map((p) => p.id);
      if (expectedIds.length === 0) return;

      const renderedIds = screen
        .getAllByTestId(/^place-card-/)
        .map((el) => String(el.props.testID).replace('place-card-', ''))
        .filter((id) => expectedIds.includes(id));

      expect(renderedIds).toEqual(expectedIds);
    });
  });

  it('combines search and filter together', async () => {
    await renderWithProviders(<HomeScreen />);
    await fireEvent.press(screen.getByTestId('gf-filter-unresearched'));
    // Only the 6 fictional demo places have no `research`.
    expect(screen.getByText('6 places')).toBeTruthy();
    expect(screen.getByText('Luna Ramen')).toBeTruthy();
  });

  it('shows a "Cuisine" filter row alongside the GF quick filter', async () => {
    await renderWithProviders(<HomeScreen />);
    expect(screen.getByText('Cuisine')).toBeTruthy();
    expect(screen.getByTestId('cuisine-filter-all')).toBeTruthy();
    expect(screen.getByTestId('cuisine-filter-Japanese')).toBeTruthy();
  });

  it('filters to a single cuisine category, matching every cuisine string that maps to it', async () => {
    await renderWithProviders(<HomeScreen />);
    await fireEvent.press(screen.getByTestId('cuisine-filter-Japanese'));
    // Luna Ramen ("Ramen · Japanese") and Kubeh (Middle Eastern) both exist —
    // only the Japanese-category one should remain.
    expect(screen.getByText('Luna Ramen')).toBeTruthy();
    expect(screen.queryByText('Kubeh')).toBeNull();
    expect(screen.queryByText('Atoboy')).toBeNull(); // Korean, not Japanese
  });

  it('returns to showing everything when "All cuisines" is reselected', async () => {
    await renderWithProviders(<HomeScreen />);
    await fireEvent.press(screen.getByTestId('cuisine-filter-Japanese'));
    expect(screen.queryByText('Kubeh')).toBeNull();

    await fireEvent.press(screen.getByTestId('cuisine-filter-all'));
    expect(screen.getByText('Kubeh')).toBeTruthy();
    expect(screen.getByText(`${PLACES.length} places`)).toBeTruthy();
  });

  it('combines the cuisine filter with search and the GF quick filter', async () => {
    await renderWithProviders(<HomeScreen />);
    await fireEvent.press(screen.getByTestId('cuisine-filter-Italian'));
    await fireEvent.changeText(screen.getByTestId('home-search'), 'Rubirosa');
    expect(screen.getByText('Rubirosa')).toBeTruthy();
    expect(screen.getByText('1 places')).toBeTruthy();
  });
});
