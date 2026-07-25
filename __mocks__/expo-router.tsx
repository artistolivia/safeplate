/**
 * Manual mock for `expo-router`, used automatically by Jest for every test
 * (node_modules package mocks in a root `__mocks__/` dir apply without an
 * explicit `jest.mock()` call). The implementation lives in
 * `src/test-utils/expoRouterMock.tsx` so tests can import `mockRouter` with
 * proper TypeScript types instead of reaching into this file directly.
 */
export * from '../src/test-utils/expoRouterMock';
