import { fireEvent, screen } from '@testing-library/react-native';
import React from 'react';
import { Linking } from 'react-native';

import { PlaceDetailScreen } from './PlaceDetailScreen';
import { renderWithProviders } from '@/test-utils/renderWithProviders';

describe('PlaceDetailScreen', () => {
  it('renders place details, checklist, and menu requests for a celiac user', async () => {
    await renderWithProviders(<PlaceDetailScreen placeId="luna-ramen" />, {
      initialUserId: 'u-maya',
    });
    expect(screen.getByText('Luna Ramen')).toBeTruthy();
    // "Community-verified" appears in the status pill and on multiple
    // community-verified checklist fields.
    expect(screen.getAllByText('Community-verified').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText('Broth base')).toBeTruthy();
    expect(screen.getByText('Gluten-free gyoza')).toBeTruthy();
    // Celiac can wish: interactive stepper should be present.
    expect(screen.getByTestId('wish-submit')).toBeTruthy();
    // Wish + menu requests now live in one merged "Tell them what you need"
    // card instead of two separate sections.
    expect(screen.getByText('Tell them what you need')).toBeTruthy();
    expect(screen.getByText('Would you eat here?')).toBeTruthy();
    expect(screen.getByText("What's missing?")).toBeTruthy();
  });

  it('shows the restaurant read-only note instead of a wish control for a restaurant user', async () => {
    await renderWithProviders(<PlaceDetailScreen placeId="luna-ramen" />, {
      initialUserId: 'u-devon',
    });
    expect(screen.queryByTestId('wish-submit')).toBeNull();
    expect(screen.getByText(/only diners can create a wish/)).toBeTruthy();
  });

  it('shows a not-found message for an unknown place id', async () => {
    await renderWithProviders(<PlaceDetailScreen placeId="does-not-exist" />);
    expect(screen.getByText("We couldn't find that place.")).toBeTruthy();
  });

  it('shows an empty-requests message for a place with no menu requests', async () => {
    await renderWithProviders(<PlaceDetailScreen placeId="bartletts-pub" />);
    expect(screen.getByText('No open requests for this place yet.')).toBeTruthy();
  });

  it('shows the address with a Google Maps link and the pre-verification research card for a real seed place', async () => {
    await renderWithProviders(<PlaceDetailScreen placeId="atoboy" />, { initialUserId: 'u-maya' });
    expect(screen.getByText(/43 E 28th St/)).toBeTruthy();
    expect(screen.getByTestId('open-maps-link')).toBeTruthy();
    // Seed places arrive unknown regardless of how the research reads.
    expect(screen.getByText('Not yet confirmed')).toBeTruthy();
    expect(screen.getByText(/No celiac has confirmed safety here yet/)).toBeTruthy();
    expect(screen.getByText(/Not verified by a celiac/)).toBeTruthy();
  });

  it('opens Google Maps and the restaurant menu link when pressed', async () => {
    const openUrl = jest.spyOn(Linking, 'openURL').mockResolvedValue(true);
    await renderWithProviders(<PlaceDetailScreen placeId="atoboy" />, { initialUserId: 'u-maya' });

    await fireEvent.press(screen.getByTestId('open-maps-link'));
    expect(openUrl).toHaveBeenLastCalledWith(expect.stringContaining('google.com/maps'));

    // Atoboy is one of the seed places with a real menuUrl (see nycRestaurantWeekData.js).
    expect(screen.getByTestId('open-menu-link')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('open-menu-link'));
    expect(openUrl).toHaveBeenLastCalledWith('https://www.atoboynyc.com/');

    openUrl.mockRestore();
  });

  it('omits the menu link for a place with no known menuUrl', async () => {
    // Luna Ramen is a fictional demo place with no `menuUrl` set.
    await renderWithProviders(<PlaceDetailScreen placeId="luna-ramen" />, {
      initialUserId: 'u-maya',
    });
    expect(screen.queryByTestId('open-menu-link')).toBeNull();
  });

  it('lets a celiac submit a wish and see it reflected as already-wished', async () => {
    await renderWithProviders(<PlaceDetailScreen placeId="atoboy" />, { initialUserId: 'u-maya' });
    await fireEvent.press(screen.getByTestId('wish-submit'));
    expect(screen.getByText('✓ Wish sent for a party of 2')).toBeTruthy();
  });

  it('lets a celiac add a new menu request and upvote an existing one', async () => {
    await renderWithProviders(<PlaceDetailScreen placeId="luna-ramen" />, {
      initialUserId: 'u-maya',
    });

    await fireEvent.changeText(
      screen.getByTestId('new-request-input'),
      'A gluten-free dessert flight',
    );
    await fireEvent.press(screen.getByTestId('submit-request'));
    expect(screen.getByText('A gluten-free dessert flight')).toBeTruthy();

    const gyozaUpvote = screen.getByTestId('upvote-mr-1');
    expect(gyozaUpvote.props.accessibilityLabel).toBe('Upvote this request');
    await fireEvent.press(gyozaUpvote);
    expect(screen.getByTestId('upvote-mr-1').props.accessibilityLabel).toBe('Already upvoted');
  });

  it('hides the add-request form for a restaurant account', async () => {
    await renderWithProviders(<PlaceDetailScreen placeId="luna-ramen" />, {
      initialUserId: 'u-devon',
    });
    expect(screen.queryByTestId('new-request-input')).toBeNull();
  });

  it('lets a celiac create a folder and save the place into it', async () => {
    await renderWithProviders(<PlaceDetailScreen placeId="atoboy" />, { initialUserId: 'u-maya' });

    await fireEvent.changeText(screen.getByTestId('new-folder-input'), 'Try next month');
    await fireEvent.press(screen.getByTestId('create-folder-submit'));

    expect(screen.getByText('✓ Try next month')).toBeTruthy();
  });

  it('shows Google review data and the celiac fit score for a place that has it', async () => {
    await renderWithProviders(<PlaceDetailScreen placeId="luna-ramen" />, {
      initialUserId: 'u-maya',
    });
    expect(screen.getByText('★ 4.6')).toBeTruthy();
    expect(screen.getByText(/1,240 reviews/)).toBeTruthy();
    expect(screen.getByText('No recurring food quality complaints found')).toBeTruthy();
    expect(screen.getByText('Celiac fit score')).toBeTruthy();
  });

  it('shows a fallback message when a place has no Google review data', async () => {
    // Casa Oaxaca is one of the 2 real seed places with no defensible Google figure.
    await renderWithProviders(<PlaceDetailScreen placeId="casa-oaxaca" />, {
      initialUserId: 'u-maya',
    });
    expect(screen.getByText('No Google review data found for this place yet.')).toBeTruthy();
  });

  it('lets a celiac toggle an existing folder on and off', async () => {
    await renderWithProviders(<PlaceDetailScreen placeId="fonda-maiz" />, {
      initialUserId: 'u-maya',
    });

    const dateNightChip = screen.getByTestId('folder-chip-list-date-night');
    expect(screen.getByText('+ Date night')).toBeTruthy();

    await fireEvent.press(dateNightChip);
    expect(screen.getByText('✓ Date night')).toBeTruthy();

    await fireEvent.press(dateNightChip);
    expect(screen.getByText('+ Date night')).toBeTruthy();
  });
});
