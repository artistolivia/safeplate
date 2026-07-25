import { render, screen } from '@testing-library/react-native';
import React from 'react';

import { StatusPill } from './StatusPill';

describe('StatusPill', () => {
  it('renders the plain label for unknown/stale/avoid statuses', async () => {
    await render(<StatusPill status="unknown" />);
    expect(screen.getByText('Not yet confirmed')).toBeTruthy();
  });

  it('renders "Verified" when verified but not community-verified', async () => {
    await render(<StatusPill status="verified" />);
    expect(screen.getByText('Verified')).toBeTruthy();
  });

  it('renders "Community-verified" when verified and communityVerified is true', async () => {
    await render(<StatusPill status="verified" communityVerified />);
    expect(screen.getByText('Community-verified')).toBeTruthy();
  });

  it('ignores communityVerified when status is not verified', async () => {
    await render(<StatusPill status="stale" communityVerified />);
    expect(screen.getByText('Stale — needs re-verification')).toBeTruthy();
  });

  it('sets an accessible label', async () => {
    await render(<StatusPill status="avoid" />);
    expect(screen.getByLabelText('Status: Avoid')).toBeTruthy();
  });
});
