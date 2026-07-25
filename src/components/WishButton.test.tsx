import { fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';

import { WishButton } from './WishButton';
import { MAX_PLAUSIBLE_PARTY_SIZE } from '@/domain/partyMath';

describe('WishButton', () => {
  it('shows a restaurant-facing note and no interactive controls when canWish is false', async () => {
    await render(<WishButton canWish={false} onSubmit={jest.fn()} />);
    expect(screen.getByText(/only diners can create a wish/)).toBeTruthy();
    expect(screen.queryByTestId('wish-submit')).toBeNull();
  });

  it('defaults party size to 2 and increments/decrements within the plausible range', async () => {
    await render(<WishButton canWish onSubmit={jest.fn()} />);
    expect(screen.getByTestId('wish-party-size').props.children).toBe(2);

    await fireEvent.press(screen.getByTestId('wish-party-increase'));
    expect(screen.getByTestId('wish-party-size').props.children).toBe(3);

    await fireEvent.press(screen.getByTestId('wish-party-decrease'));
    await fireEvent.press(screen.getByTestId('wish-party-decrease'));
    expect(screen.getByTestId('wish-party-size').props.children).toBe(1);

    // Floor at 1.
    await fireEvent.press(screen.getByTestId('wish-party-decrease'));
    expect(screen.getByTestId('wish-party-size').props.children).toBe(1);
  });

  it('caps party size at the plausible maximum, not 12', async () => {
    await render(<WishButton canWish onSubmit={jest.fn()} />);
    for (let i = 0; i < 15; i += 1) {
      await fireEvent.press(screen.getByTestId('wish-party-increase'));
    }
    expect(screen.getByTestId('wish-party-size').props.children).toBe(MAX_PLAUSIBLE_PARTY_SIZE);
  });

  it('submits a wish and calls onSubmit with the chosen party size', async () => {
    const onSubmit = jest.fn();
    await render(<WishButton canWish onSubmit={onSubmit} />);
    await fireEvent.press(screen.getByTestId('wish-party-increase'));
    await fireEvent.press(screen.getByTestId('wish-submit'));

    expect(onSubmit).toHaveBeenCalledWith(3);
  });

  it('shows the confirmed state once an existingPartySize is provided', async () => {
    await render(<WishButton canWish existingPartySize={4} onSubmit={jest.fn()} />);
    expect(screen.getByText('✓ Wish sent for a party of 4')).toBeTruthy();
    expect(screen.queryByTestId('wish-submit')).toBeNull();
  });

  it('lets the diner change their mind and re-submit a different size', async () => {
    const onSubmit = jest.fn();
    await render(<WishButton canWish existingPartySize={4} onSubmit={onSubmit} />);

    await fireEvent.press(screen.getByText('Change'));
    expect(screen.getByTestId('wish-party-size').props.children).toBe(4);

    await fireEvent.press(screen.getByTestId('wish-party-increase'));
    await fireEvent.press(screen.getByTestId('wish-submit'));
    expect(onSubmit).toHaveBeenCalledWith(5);
  });
});
