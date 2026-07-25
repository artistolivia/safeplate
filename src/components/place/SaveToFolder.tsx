import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { useFolders } from '@/context/FoldersContext';
import { colors, radius, spacing, typography } from '@/theme';

interface SaveToFolderProps {
  placeId: string;
  userId: string;
  canSave: boolean;
}

/** Folders are circle-shared place collections (PRD §5 "Shared list") — any
 * celiac or ally can create one and toggle any place in or out of it. */
export function SaveToFolder({ placeId, userId, canSave }: SaveToFolderProps) {
  const { folders, createFolder, toggleSave, isSaved } = useFolders();
  const [newFolderName, setNewFolderName] = useState('');

  if (!canSave) {
    return <Text style={typography.sub}>Only diners can save places to a folder.</Text>;
  }

  function handleCreateAndSave() {
    const name = newFolderName.trim();
    if (!name) return;
    const folder = createFolder(name);
    toggleSave(folder.id, placeId, userId);
    setNewFolderName('');
  }

  return (
    <View style={styles.container}>
      {folders.map((folder) => {
        const saved = isSaved(folder.id, placeId);
        return (
          <Pressable
            key={folder.id}
            onPress={() => toggleSave(folder.id, placeId, userId)}
            style={[styles.chip, saved && styles.chipSaved]}
            accessibilityRole="button"
            accessibilityState={{ selected: saved }}
            testID={`folder-chip-${folder.id}`}
          >
            <Text style={[styles.chipLabel, saved && styles.chipLabelSaved]}>
              {saved ? '✓ ' : '+ '}
              {folder.name}
            </Text>
          </Pressable>
        );
      })}

      <View style={styles.newFolderRow}>
        <TextInput
          value={newFolderName}
          onChangeText={setNewFolderName}
          placeholder="New folder name"
          placeholderTextColor={colors.muted}
          style={styles.input}
          testID="new-folder-input"
          returnKeyType="done"
          onSubmitEditing={handleCreateAndSave}
        />
        <Pressable
          onPress={handleCreateAndSave}
          disabled={newFolderName.trim().length === 0}
          style={[
            styles.createButton,
            newFolderName.trim().length === 0 && styles.createButtonDisabled,
          ]}
          accessibilityRole="button"
          testID="create-folder-submit"
        >
          <Text style={styles.createButtonLabel}>Create & save</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  chipSaved: {
    borderColor: colors.verdant,
    backgroundColor: '#EAF4EE',
  },
  chipLabel: {
    fontSize: 13,
    color: colors.ink,
  },
  chipLabelSaved: {
    color: colors.verdant,
    fontWeight: '600',
  },
  newFolderRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    fontSize: 13,
    color: colors.ink,
  },
  createButton: {
    backgroundColor: colors.ink,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    justifyContent: 'center',
  },
  createButtonDisabled: {
    opacity: 0.4,
  },
  createButtonLabel: {
    color: colors.paper,
    fontWeight: '600',
    fontSize: 12,
  },
});
