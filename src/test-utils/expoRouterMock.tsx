import React from 'react';

/**
 * Shared implementation behind the root `__mocks__/expo-router.tsx` manual
 * mock (Jest substitutes it for every `import ... from 'expo-router'`
 * automatically — node_modules mocks in a root `__mocks__/` dir need no
 * explicit `jest.mock()` call). It lives under `src/` instead of directly in
 * `__mocks__/` so tests can `import { mockRouter } from '@/test-utils/expoRouterMock'`
 * and get real TypeScript types — the real `expo-router` package's `.d.ts`
 * has no `mockRouter` export, so importing it "from 'expo-router'" would
 * only type-check by accident.
 *
 * Screens are tested in isolation from the file-based router (they receive
 * route params as plain props), so this only needs to cover the hooks and
 * components screens actually import: `useRouter`.
 */
export const mockRouter = {
  push: jest.fn(),
  replace: jest.fn(),
  back: jest.fn(),
  canGoBack: jest.fn(() => true),
  setParams: jest.fn(),
};

export function useRouter() {
  return mockRouter;
}

export function useLocalSearchParams() {
  return {};
}

export function Link({ children }: { children: React.ReactNode; href?: unknown }) {
  return <>{children}</>;
}

export const Stack = Object.assign(
  ({ children }: { children?: React.ReactNode }) => <>{children}</>,
  { Screen: () => null },
);

export const Tabs = Object.assign(
  ({ children }: { children?: React.ReactNode }) => <>{children}</>,
  { Screen: () => null },
);
