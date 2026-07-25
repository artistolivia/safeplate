import { render, screen } from '@testing-library/react-native';
import React from 'react';

import { TrustBadge } from './TrustBadge';
import { TRUST_TIER_LABEL } from '@/domain/trust';
import type { TrustTier } from '@/types';

describe('TrustBadge', () => {
  it.each(Object.keys(TRUST_TIER_LABEL) as TrustTier[])(
    'renders the label for %s',
    async (tier) => {
      await render(<TrustBadge tier={tier} />);
      expect(screen.getByText(TRUST_TIER_LABEL[tier])).toBeTruthy();
    },
  );

  it('sets an accessible label describing the tier', async () => {
    await render(<TrustBadge tier="community-verified" />);
    expect(screen.getByLabelText('Trust tier: Community-verified')).toBeTruthy();
  });
});
