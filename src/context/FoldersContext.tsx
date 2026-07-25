import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

import { CIRCLE } from '@/data/circle';
import type { SharedList } from '@/types';

/**
 * Folders are the PRD's "Shared list" concept (§5): "collaboratively edited
 * place collections ('Date night,' 'Near the office')." Celiac and ally
 * roles can both create one and save places into it (PRD Appendix A: "Create
 * shared lists & plans" is ✓ for both roles) — restaurants can't.
 */
interface FoldersContextValue {
  folders: SharedList[];
  createFolder: (name: string) => SharedList;
  /** Adds the place if it isn't already in the folder, removes it if it is. */
  toggleSave: (folderId: string, placeId: string, userId: string) => void;
  isSaved: (folderId: string, placeId: string) => boolean;
  foldersContaining: (placeId: string) => SharedList[];
}

const FoldersContext = createContext<FoldersContextValue | undefined>(undefined);

let nextFolderSeq = 1;

export function FoldersProvider({ children }: { children: React.ReactNode }) {
  const [folders, setFolders] = useState<SharedList[]>(CIRCLE.lists);

  const createFolder = useCallback((name: string): SharedList => {
    const folder: SharedList = { id: `list-live-${nextFolderSeq++}`, name, items: [] };
    setFolders((current) => [...current, folder]);
    return folder;
  }, []);

  const toggleSave = useCallback((folderId: string, placeId: string, userId: string) => {
    setFolders((current) =>
      current.map((folder) => {
        if (folder.id !== folderId) return folder;
        const alreadySaved = folder.items.some((item) => item.placeId === placeId);
        return {
          ...folder,
          items: alreadySaved
            ? folder.items.filter((item) => item.placeId !== placeId)
            : [...folder.items, { placeId, addedByUserId: userId }],
        };
      }),
    );
  }, []);

  const isSaved = useCallback(
    (folderId: string, placeId: string) =>
      folders.find((f) => f.id === folderId)?.items.some((item) => item.placeId === placeId) ??
      false,
    [folders],
  );

  const foldersContaining = useCallback(
    (placeId: string) => folders.filter((f) => f.items.some((item) => item.placeId === placeId)),
    [folders],
  );

  const value = useMemo<FoldersContextValue>(
    () => ({ folders, createFolder, toggleSave, isSaved, foldersContaining }),
    [folders, createFolder, toggleSave, isSaved, foldersContaining],
  );

  return <FoldersContext.Provider value={value}>{children}</FoldersContext.Provider>;
}

export function useFolders(): FoldersContextValue {
  const ctx = useContext(FoldersContext);
  if (!ctx) {
    throw new Error('useFolders must be used within a FoldersProvider');
  }
  return ctx;
}
