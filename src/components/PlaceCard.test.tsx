import { fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';

import { PlaceCard } from './PlaceCard';
import { getPlaceById } from '@/data/places';

describe('PlaceCard', () => {
  it('renders name, cuisine/neighborhood/price, and a computed status pill', async () => {
    const place = getPlaceById('luna-ramen')!;
    await render(<PlaceCard place={place} />);
    expect(screen.getByText('Luna Ramen')).toBeTruthy();
    expect(screen.getByText(/Ramen · Japanese/)).toBeTruthy();
    expect(screen.getByText('Community-verified')).toBeTruthy();
    expect(screen.getByText('6 confirmed-safe items')).toBeTruthy();
    expect(screen.getByText('Claimed profile')).toBeTruthy();
  });

  it('renders singular item copy and the empty-items message', async () => {
    const green = getPlaceById('green-table')!;
    await render(<PlaceCard place={green} />);
    expect(screen.getByText('No confirmed-safe items yet')).toBeTruthy();
    expect(screen.queryByText('Claimed profile')).toBeNull();
  });

  it('renders singular "item" for exactly one confirmed-safe item', async () => {
    const copperFig = getPlaceById('copper-fig')!;
    await render(
      <PlaceCard
        place={{ ...copperFig, menuDepth: { confirmedSafeItems: 1, hasDedicatedMenu: false } }}
      />,
    );
    expect(screen.getByText('1 confirmed-safe item')).toBeTruthy();
  });

  it('calls onPress when tapped', async () => {
    const place = getPlaceById('fonda-maiz')!;
    const onPress = jest.fn();
    await render(<PlaceCard place={place} onPress={onPress} />);
    await fireEvent.press(screen.getByTestId(`place-card-${place.id}`));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('shows the celiac fit score for every place, including ones with no research at all', async () => {
    // Casa Oaxaca is a real seed place with "no info found" research and no
    // Google review data (one of the two genuine data gaps) — no-data band.
    const researched = getPlaceById('casa-oaxaca')!;
    await render(<PlaceCard place={researched} />);
    expect(screen.getByText(/No signal yet/)).toBeTruthy();

    // Luna Ramen is community-verified with no `.research` — still gets a score.
    const fictional = getPlaceById('luna-ramen')!;
    await render(<PlaceCard place={fictional} />);
    expect(screen.getByText(/Strong fit — celiac-confirmed/)).toBeTruthy();
  });

  it('hides the numeric score for an avoid-status place, showing just the band', async () => {
    const avoided = getPlaceById('bartletts-pub')!;
    await render(<PlaceCard place={avoided} />);
    expect(screen.getByText('Avoid — reaction reported')).toBeTruthy();
    expect(screen.queryByText(/\/100/)).toBeNull();
  });
});
