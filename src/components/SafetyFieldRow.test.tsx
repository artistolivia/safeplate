import { render, screen } from '@testing-library/react-native';
import React from 'react';

import { SafetyFieldRow } from './SafetyFieldRow';
import type { SafetyField } from '@/types';

describe('SafetyFieldRow', () => {
  it('renders label, value, date, and trust tier together', async () => {
    const field: SafetyField = {
      key: 'broth-base',
      label: 'Broth base',
      value: 'Tamari-based shoyu broth, no barley malt',
      tier: 'community-verified',
      sourceUserId: 'u-maya',
      date: '2027-02-22',
    };
    await render(<SafetyFieldRow field={field} />);
    expect(screen.getByText('Broth base')).toBeTruthy();
    expect(screen.getByText('Tamari-based shoyu broth, no barley malt')).toBeTruthy();
    expect(screen.getByText('Dated 2027-02-22')).toBeTruthy();
    expect(screen.getByText('Community-verified')).toBeTruthy();
  });
});
