import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

import { SAMPLE_PROFILES } from '@/data/users';
import type { UserProfile } from '@/types';

interface UserContextValue {
  currentUser: UserProfile;
  profiles: UserProfile[];
  switchTo: (userId: string) => void;
}

const UserContext = createContext<UserContextValue | undefined>(undefined);

interface UserProviderProps {
  children: React.ReactNode;
  /** Overrides the starting profile — used by screen tests that need a
   * specific role without simulating a switch through the UI first. */
  initialUserId?: string;
}

export function UserProvider({ children, initialUserId }: UserProviderProps) {
  const [currentUserId, setCurrentUserId] = useState(initialUserId ?? SAMPLE_PROFILES[0].id);

  const switchTo = useCallback((userId: string) => {
    setCurrentUserId(userId);
  }, []);

  const currentUser = useMemo(
    () => SAMPLE_PROFILES.find((p) => p.id === currentUserId) ?? SAMPLE_PROFILES[0],
    [currentUserId],
  );

  const value = useMemo<UserContextValue>(
    () => ({ currentUser, profiles: SAMPLE_PROFILES, switchTo }),
    [currentUser, switchTo],
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser(): UserContextValue {
  const ctx = useContext(UserContext);
  if (!ctx) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return ctx;
}
