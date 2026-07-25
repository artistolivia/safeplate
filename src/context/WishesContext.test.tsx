import { fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { Pressable, Text } from 'react-native';

import { WishesProvider, useWishes } from './WishesContext';
import { APP_NOW } from '@/data/constants';

function Probe({ placeId, userId }: { placeId: string; userId: string }) {
  const { wishesForPlace, myWishForPlace, submitWish } = useWishes();
  const mine = myWishForPlace(placeId, userId);
  return (
    <>
      <Text testID="count">{wishesForPlace(placeId).length}</Text>
      <Text testID="mine">{mine ? mine.partySize : 'none'}</Text>
      <Pressable testID="wish-2" onPress={() => submitWish(placeId, userId, 2)}>
        <Text>wish 2</Text>
      </Pressable>
      <Pressable testID="wish-6" onPress={() => submitWish(placeId, userId, 6)}>
        <Text>wish 6</Text>
      </Pressable>
      <Pressable testID="wish-99" onPress={() => submitWish(placeId, userId, 99)}>
        <Text>wish 99 (should clamp)</Text>
      </Pressable>
    </>
  );
}

describe('WishesContext', () => {
  it('starts empty for a place with no seed wishes', async () => {
    await render(
      <WishesProvider>
        <Probe placeId="brand-new-place" userId="u-test" />
      </WishesProvider>,
    );
    expect(screen.getByTestId('count').props.children).toBe(0);
    expect(screen.getByTestId('mine').props.children).toBe('none');
  });

  it('adds a new wish and reflects it as "mine" for that user/place', async () => {
    await render(
      <WishesProvider>
        <Probe placeId="brand-new-place" userId="u-test" />
      </WishesProvider>,
    );
    await fireEvent.press(screen.getByTestId('wish-2'));
    expect(screen.getByTestId('count').props.children).toBe(1);
    expect(screen.getByTestId('mine').props.children).toBe(2);
  });

  it('upserts within the same month instead of stacking a second wish', async () => {
    await render(
      <WishesProvider>
        <Probe placeId="brand-new-place" userId="u-test" />
      </WishesProvider>,
    );
    await fireEvent.press(screen.getByTestId('wish-2'));
    await fireEvent.press(screen.getByTestId('wish-6'));
    expect(screen.getByTestId('count').props.children).toBe(1);
    expect(screen.getByTestId('mine').props.children).toBe(6);
  });

  it('clamps an out-of-range party size to the plausible maximum', async () => {
    await render(
      <WishesProvider>
        <Probe placeId="brand-new-place" userId="u-test" />
      </WishesProvider>,
    );
    await fireEvent.press(screen.getByTestId('wish-99'));
    expect(screen.getByTestId('mine').props.children).toBe(8);
  });

  it('keeps wishes from different users on the same place separate', async () => {
    function TwoUsers() {
      const { wishesForPlace, submitWish } = useWishes();
      return (
        <>
          <Text testID="shared-count">{wishesForPlace('shared-place').length}</Text>
          <Pressable testID="a-wishes" onPress={() => submitWish('shared-place', 'u-a', 2)}>
            <Text>a wishes</Text>
          </Pressable>
          <Pressable testID="b-wishes" onPress={() => submitWish('shared-place', 'u-b', 4)}>
            <Text>b wishes</Text>
          </Pressable>
        </>
      );
    }
    await render(
      <WishesProvider>
        <TwoUsers />
      </WishesProvider>,
    );
    await fireEvent.press(screen.getByTestId('a-wishes'));
    await fireEvent.press(screen.getByTestId('b-wishes'));
    expect(screen.getByTestId('shared-count').props.children).toBe(2);
  });

  it('throws when useWishes is called outside a WishesProvider', async () => {
    function Bare() {
      useWishes();
      return null;
    }
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
    await expect(render(<Bare />)).rejects.toThrow(
      'useWishes must be used within a WishesProvider',
    );
    spy.mockRestore();
  });
});

describe('WishesContext date stamping', () => {
  it('stamps new wishes with the app-fixed "now" date', async () => {
    function DateProbe() {
      const { wishesForPlace, submitWish } = useWishes();
      const wishes = wishesForPlace('dated-place');
      return (
        <>
          <Text testID="date">{wishes[0]?.date ?? 'none'}</Text>
          <Pressable testID="wish" onPress={() => submitWish('dated-place', 'u1', 2)}>
            <Text>wish</Text>
          </Pressable>
        </>
      );
    }
    await render(
      <WishesProvider>
        <DateProbe />
      </WishesProvider>,
    );
    await fireEvent.press(screen.getByTestId('wish'));
    expect(screen.getByTestId('date').props.children).toBe(APP_NOW);
  });
});
