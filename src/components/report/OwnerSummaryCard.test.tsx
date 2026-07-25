import { render, screen } from '@testing-library/react-native';
import React from 'react';

import { OwnerSummaryCard } from './OwnerSummaryCard';

describe('OwnerSummaryCard', () => {
  it('renders the AI-drafted badge, hint, and quote', async () => {
    await render(<OwnerSummaryCard summary="41 parties told SafePlate they'd eat here." />);
    expect(screen.getByText('Drafted by SafePlate AI')).toBeTruthy();
    expect(screen.getByText(/edit before forwarding/)).toBeTruthy();
    expect(screen.getByText("41 parties told SafePlate they'd eat here.")).toBeTruthy();
  });
});
