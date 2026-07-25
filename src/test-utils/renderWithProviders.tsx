import { render } from '@testing-library/react-native';
import React from 'react';
import { SafeAreaProvider, type Metrics } from 'react-native-safe-area-context';

import { AppProviders } from '@/context/AppProviders';

const TEST_METRICS: Metrics = {
  frame: { x: 0, y: 0, width: 375, height: 812 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

interface RenderWithProvidersOptions {
  initialUserId?: string;
}

/** Wraps a screen under test with the same providers the real app mounts
 * (safe-area + every app-data context), so screens can be rendered in
 * isolation from the file-based router. */
export function renderWithProviders(
  ui: React.ReactElement,
  { initialUserId }: RenderWithProvidersOptions = {},
) {
  return render(
    <SafeAreaProvider initialMetrics={TEST_METRICS}>
      <AppProviders initialUserId={initialUserId}>{ui}</AppProviders>
    </SafeAreaProvider>,
  );
}
