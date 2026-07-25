import { render, screen } from '@testing-library/react-native';
import React from 'react';

import { NoteBox } from './NoteBox';

describe('NoteBox', () => {
  it('renders the label badge and body text', async () => {
    await render(<NoteBox label="Freshness">Verification ages by design.</NoteBox>);
    expect(screen.getByText('Freshness')).toBeTruthy();
    expect(screen.getByText('Verification ages by design.')).toBeTruthy();
  });
});
