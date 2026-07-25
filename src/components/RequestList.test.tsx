import { render, screen } from '@testing-library/react-native';
import React from 'react';

import { RequestList, type RequestListItem } from './RequestList';

describe('RequestList', () => {
  const items: RequestListItem[] = [
    { votes: 63, ask: 'A gluten-free noodle option (rice or shirataki)', tag: 'menu' },
    { votes: 28, ask: 'Dedicated boil water for gluten-free noodles', tag: 'protocol' },
  ];

  it('renders every item with votes, ask text, and a plain-language tag', async () => {
    await render(<RequestList items={items} />);
    expect(screen.getByText('63')).toBeTruthy();
    expect(screen.getByText('A gluten-free noodle option (rice or shirataki)')).toBeTruthy();
    expect(screen.getByText('Dish')).toBeTruthy();
    expect(screen.getByText('Practice')).toBeTruthy();
  });

  it('renders an optional trailing note', async () => {
    await render(<RequestList items={items} note="Upvotes, trailing 90 days." />);
    expect(screen.getByText('Upvotes, trailing 90 days.')).toBeTruthy();
  });

  it('renders nothing extra when no note is given', async () => {
    await render(<RequestList items={items} />);
    expect(screen.queryByText('Upvotes, trailing 90 days.')).toBeNull();
  });

  it('handles an empty list without crashing', async () => {
    await render(<RequestList items={[]} />);
    expect(screen.queryByText('Dish')).toBeNull();
  });
});
