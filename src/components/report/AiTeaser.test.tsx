import { render, screen } from '@testing-library/react-native';
import React from 'react';

import { AiTeaser } from './AiTeaser';

describe('AiTeaser', () => {
  it('renders the advisory label and body', async () => {
    await render(<AiTeaser teaser={{ label: 'AI · advisory', body: 'Menu gap preview.' }} />);
    expect(screen.getByText('AI · advisory')).toBeTruthy();
    expect(screen.getByText('Menu gap preview.')).toBeTruthy();
  });
});
