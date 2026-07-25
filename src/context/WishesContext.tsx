import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

import { APP_NOW } from '@/data/constants';
import { WISHES as SEED_WISHES } from '@/data/wishes';
import { clampPartySize, findWishThisMonth } from '@/domain/partyMath';
import type { Wish } from '@/types';

interface WishesContextValue {
  wishes: Wish[];
  wishesForPlace: (placeId: string) => Wish[];
  /** This user's wish for this place in the current calendar month, if any —
   * drives the "already wished" vs. "wish now" UI state. */
  myWishForPlace: (placeId: string, userId: string) => Wish | undefined;
  /** Upserts: at most one counted wish per user per place per month (PRD §14
   * "dedupe per place per month"). Submitting again this month edits the
   * existing wish instead of adding a second one. */
  submitWish: (placeId: string, userId: string, partySize: number) => void;
}

const WishesContext = createContext<WishesContextValue | undefined>(undefined);

let nextWishSeq = 1;

export function WishesProvider({ children }: { children: React.ReactNode }) {
  const [wishes, setWishes] = useState<Wish[]>(SEED_WISHES);

  const submitWish = useCallback((placeId: string, userId: string, partySize: number) => {
    const size = clampPartySize(partySize);
    setWishes((current) => {
      const existing = findWishThisMonth(current, userId, placeId, APP_NOW);
      if (existing) {
        return current.map((w) =>
          w.id === existing.id ? { ...w, partySize: size, date: APP_NOW } : w,
        );
      }
      const newWish: Wish = {
        id: `w-live-${nextWishSeq++}`,
        placeId,
        userId,
        partySize: size,
        date: APP_NOW,
      };
      return [...current, newWish];
    });
  }, []);

  const wishesForPlace = useCallback(
    (placeId: string) => wishes.filter((w) => w.placeId === placeId),
    [wishes],
  );

  const myWishForPlace = useCallback(
    (placeId: string, userId: string) => findWishThisMonth(wishes, userId, placeId, APP_NOW),
    [wishes],
  );

  const value = useMemo<WishesContextValue>(
    () => ({ wishes, wishesForPlace, myWishForPlace, submitWish }),
    [wishes, wishesForPlace, myWishForPlace, submitWish],
  );

  return <WishesContext.Provider value={value}>{children}</WishesContext.Provider>;
}

export function useWishes(): WishesContextValue {
  const ctx = useContext(WishesContext);
  if (!ctx) {
    throw new Error('useWishes must be used within a WishesProvider');
  }
  return ctx;
}
