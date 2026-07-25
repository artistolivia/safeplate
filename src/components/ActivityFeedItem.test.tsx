import { render, screen } from '@testing-library/react-native';
import React from 'react';

import { ActivityFeedItem } from './ActivityFeedItem';
import type { ActivityItem } from '@/types';

describe('ActivityFeedItem', () => {
  const actions: ActivityItem['action'][] = [
    'added-evidence',
    'confirmed-field',
    'added-place',
    'created-plan',
    'voted',
  ];

  it.each(actions)('renders detail and date for action "%s"', async (action) => {
    const item: ActivityItem = {
      id: 'a-1',
      actorId: 'u-maya',
      action,
      detail: `Some detail for ${action}`,
      date: '2027-03-01',
    };
    await render(<ActivityFeedItem item={item} />);
    expect(screen.getByText(`Some detail for ${action}`)).toBeTruthy();
    expect(screen.getByText('2027-03-01')).toBeTruthy();
  });
});
