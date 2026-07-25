import React, { createContext, useCallback, useContext, useMemo, useReducer } from 'react';

import { MENU_REQUESTS as SEED_REQUESTS } from '@/data/menuRequests';
import type { MenuRequest } from '@/types';

interface RequestsState {
  requests: MenuRequest[];
  /** requestId -> userIds who've upvoted it, so a user can't stack votes. */
  upvotedBy: Record<string, string[]>;
}

type Action =
  | { type: 'add'; id: string; placeId: string; text: string; tag: MenuRequest['tag'] }
  | { type: 'upvote'; requestId: string; userId: string };

function reducer(state: RequestsState, action: Action): RequestsState {
  switch (action.type) {
    case 'add':
      return {
        ...state,
        requests: [
          ...state.requests,
          {
            id: action.id,
            placeId: action.placeId,
            text: action.text,
            tag: action.tag,
            upvotes: 0,
          },
        ],
        upvotedBy: { ...state.upvotedBy, [action.id]: [] },
      };
    case 'upvote': {
      const voters = state.upvotedBy[action.requestId] ?? [];
      if (voters.includes(action.userId)) return state;
      return {
        requests: state.requests.map((r) =>
          r.id === action.requestId ? { ...r, upvotes: r.upvotes + 1 } : r,
        ),
        upvotedBy: { ...state.upvotedBy, [action.requestId]: [...voters, action.userId] },
      };
    }
    default:
      return state;
  }
}

interface RequestsContextValue {
  /** Sorted by upvotes descending. */
  requestsForPlace: (placeId: string) => MenuRequest[];
  /** A new request starts with 1 upvote — the requester's own — per FR-29
   * ("Create / upvote menu requests" is one capability in Appendix A). */
  addRequest: (placeId: string, userId: string, text: string, tag: MenuRequest['tag']) => void;
  upvote: (requestId: string, userId: string) => void;
  hasUpvoted: (requestId: string, userId: string) => boolean;
}

const RequestsContext = createContext<RequestsContextValue | undefined>(undefined);

let nextRequestSeq = 1;

export function RequestsProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { requests: SEED_REQUESTS, upvotedBy: {} });

  const addRequest = useCallback(
    (placeId: string, userId: string, text: string, tag: MenuRequest['tag']) => {
      const id = `mr-live-${nextRequestSeq++}`;
      dispatch({ type: 'add', id, placeId, text, tag });
      dispatch({ type: 'upvote', requestId: id, userId });
    },
    [],
  );

  const upvote = useCallback((requestId: string, userId: string) => {
    dispatch({ type: 'upvote', requestId, userId });
  }, []);

  const requestsForPlace = useCallback(
    (placeId: string) =>
      state.requests.filter((r) => r.placeId === placeId).sort((a, b) => b.upvotes - a.upvotes),
    [state.requests],
  );

  const hasUpvoted = useCallback(
    (requestId: string, userId: string) => (state.upvotedBy[requestId] ?? []).includes(userId),
    [state.upvotedBy],
  );

  const value = useMemo<RequestsContextValue>(
    () => ({ requestsForPlace, addRequest, upvote, hasUpvoted }),
    [requestsForPlace, addRequest, upvote, hasUpvoted],
  );

  return <RequestsContext.Provider value={value}>{children}</RequestsContext.Provider>;
}

export function useRequests(): RequestsContextValue {
  const ctx = useContext(RequestsContext);
  if (!ctx) {
    throw new Error('useRequests must be used within a RequestsProvider');
  }
  return ctx;
}
