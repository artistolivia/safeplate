import React from 'react';

import { FoldersProvider } from './FoldersContext';
import { RequestsProvider } from './RequestsContext';
import { UserProvider } from './UserContext';
import { WishesProvider } from './WishesContext';

interface AppProvidersProps {
  children: React.ReactNode;
  /** Forwarded to UserProvider — lets tests start on a specific sample profile. */
  initialUserId?: string;
}

/** Composes every app-data provider in one place so _layout.tsx and tests
 * don't have to know the full provider list or nesting order. */
export function AppProviders({ children, initialUserId }: AppProvidersProps) {
  return (
    <UserProvider initialUserId={initialUserId}>
      <WishesProvider>
        <RequestsProvider>
          <FoldersProvider>{children}</FoldersProvider>
        </RequestsProvider>
      </WishesProvider>
    </UserProvider>
  );
}
