import { render, screen } from '@testing-library/react-native';
import React from 'react';

import { SectionTitle } from './SectionTitle';

describe('SectionTitle', () => {
  it('renders title, eyebrow, and subtitle when all are provided', async () => {
    await render(
      <SectionTitle eyebrow="Circle" title="The Gluten Detectives" subtitle="4 members" />,
    );
    expect(screen.getByText('Circle')).toBeTruthy();
    expect(screen.getByText('The Gluten Detectives')).toBeTruthy();
    expect(screen.getByText('4 members')).toBeTruthy();
  });

  it('omits the title node when no title is given', async () => {
    await render(<SectionTitle eyebrow="Just an eyebrow" />);
    expect(screen.getByText('Just an eyebrow')).toBeTruthy();
    expect(screen.queryByText('undefined')).toBeNull();
  });

  it('renders with only a title', async () => {
    await render(<SectionTitle title="Only title" />);
    expect(screen.getByText('Only title')).toBeTruthy();
  });
});
