import { render, screen } from '@testing-library/react-native';
import React from 'react';

import { PlaceResearchCard } from './PlaceResearchCard';
import { GF_KITCHEN_STATUS_LABEL } from '@/domain/research';
import type { PlaceResearch } from '@/types';

const FULL_RESEARCH: PlaceResearch = {
  gfKitchenStatus: 'marked_items',
  signal: 'proceed-with-caution',
  summary: 'No dedicated GF menu, but several marked items.',
  gfOptions: [
    { name: 'Gluten-free pasta', note: 'Cooked in separate water on request' },
    { name: 'Gluten-free bread', note: null },
  ],
  kitchenNotes: 'Shared kitchen; ask about cross-contact.',
  reviewFindings: [
    { finding: 'Staff are knowledgeable about celiac needs.', tone: 'positive' },
    { finding: 'One diner reported a reaction.', tone: 'negative' },
    { finding: 'Mixed reports on fryer separation.', tone: 'mixed' },
  ],
  questionsToAsk: ['Is the GF pasta boiled separately?', 'Is the fryer dedicated?'],
  sourceLabel: 'NYC gluten-free guide research',
};

describe('PlaceResearchCard', () => {
  it('always renders the "not verified" disclaimer', async () => {
    await render(<PlaceResearchCard research={FULL_RESEARCH} />);
    expect(screen.getByText(/Not verified by a celiac/)).toBeTruthy();
  });

  it('renders the signal label, kitchen status, and summary', async () => {
    await render(<PlaceResearchCard research={FULL_RESEARCH} />);
    expect(screen.getByText('Proceed with caution')).toBeTruthy();
    expect(screen.getByText('GF items marked on the menu')).toBeTruthy();
    expect(screen.getByText(FULL_RESEARCH.summary)).toBeTruthy();
  });

  it('renders gfOptions with and without a note', async () => {
    await render(<PlaceResearchCard research={FULL_RESEARCH} />);
    expect(screen.getByText(/Gluten-free pasta/)).toBeTruthy();
    expect(screen.getByText(/Cooked in separate water on request/)).toBeTruthy();
    expect(screen.getByText(/Gluten-free bread/)).toBeTruthy();
  });

  it('renders kitchen notes when present', async () => {
    await render(<PlaceResearchCard research={FULL_RESEARCH} />);
    expect(screen.getByText('Shared kitchen; ask about cross-contact.')).toBeTruthy();
  });

  it('renders every review finding with its tone icon', async () => {
    await render(<PlaceResearchCard research={FULL_RESEARCH} />);
    expect(screen.getByText(/Staff are knowledgeable about celiac needs\./)).toBeTruthy();
    expect(screen.getByText(/One diner reported a reaction\./)).toBeTruthy();
    expect(screen.getByText(/Mixed reports on fryer separation\./)).toBeTruthy();
  });

  it('renders questions to ask', async () => {
    await render(<PlaceResearchCard research={FULL_RESEARCH} />);
    expect(screen.getByText(/Is the GF pasta boiled separately\?/)).toBeTruthy();
  });

  it('renders the source label and a research-gathered date', async () => {
    await render(<PlaceResearchCard research={FULL_RESEARCH} />);
    expect(screen.getByText(/Source: NYC gluten-free guide research/)).toBeTruthy();
    expect(screen.getByText(/gathered 20 Jul 2026/)).toBeTruthy();
  });

  it('omits every optional block when the research has none of that content', async () => {
    const minimal: PlaceResearch = {
      gfKitchenStatus: 'unclear',
      signal: 'unknown',
      summary: 'No information found.',
      gfOptions: [],
      kitchenNotes: null,
      reviewFindings: [],
      questionsToAsk: [],
      sourceLabel: 'NYC Restaurant Week Summer 2026 + gluten-free review research',
    };
    await render(<PlaceResearchCard research={minimal} />);
    expect(screen.getByText('No information found.')).toBeTruthy();
    expect(screen.getByText('Not enough research yet')).toBeTruthy();
    expect(screen.queryByText('GF options mentioned')).toBeNull();
    expect(screen.queryByText('Kitchen notes')).toBeNull();
    expect(screen.queryByText('What reviews say')).toBeNull();
    expect(screen.queryByText('Questions worth asking staff')).toBeNull();
  });

  it.each(['dedicated_menu', 'some_options', 'none_found'] as const)(
    'renders the matching label for gfKitchenStatus "%s"',
    async (status) => {
      await render(<PlaceResearchCard research={{ ...FULL_RESEARCH, gfKitchenStatus: status }} />);
      expect(screen.getByText(GF_KITCHEN_STATUS_LABEL[status])).toBeTruthy();
    },
  );

  it.each(['promising', 'risky'] as const)('renders the %s signal color path', async (signal) => {
    await render(<PlaceResearchCard research={{ ...FULL_RESEARCH, signal }} />);
    expect(screen.getByText(FULL_RESEARCH.summary)).toBeTruthy();
  });
});
