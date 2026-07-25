import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { REQUEST_TAGS, REQUEST_TAG_LABEL } from '@/domain/requestTags';
import { colors, radius, spacing } from '@/theme';
import type { MenuRequest } from '@/types';

interface AddMenuRequestFormProps {
  onSubmit: (text: string, tag: MenuRequest['tag']) => void;
}

/** Lets a celiac or ally add a new, specific, upvotable ask for a place
 * (PRD §5 "Menu request", FR-29). Two plain-language category buttons
 * instead of three jargon tag pills — a diner picks "what kind of change
 * this is," not an abstract taxonomy, and the choice only matters for how
 * the restaurant later filters its report. */
export function AddMenuRequestForm({ onSubmit }: AddMenuRequestFormProps) {
  const [text, setText] = useState('');
  const [tag, setTag] = useState<MenuRequest['tag']>('menu');

  function handleSubmit() {
    const trimmed = text.trim();
    if (!trimmed) return;
    onSubmit(trimmed, tag);
    setText('');
    setTag('menu');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.prompt}>What&apos;s missing, specifically?</Text>
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="e.g. “a gluten-free noodle option” or “a dedicated fryer”"
        placeholderTextColor={colors.muted}
        style={styles.input}
        testID="new-request-input"
        multiline
      />
      <View style={styles.tagRow}>
        {REQUEST_TAGS.map((t) => (
          <Pressable
            key={t}
            onPress={() => setTag(t)}
            style={[styles.tagOption, tag === t && styles.tagOptionActive]}
            accessibilityRole="button"
            accessibilityState={{ selected: tag === t }}
            testID={`request-tag-${t}`}
          >
            <Text style={[styles.tagOptionLabel, tag === t && styles.tagOptionLabelActive]}>
              {REQUEST_TAG_LABEL[t]}
            </Text>
          </Pressable>
        ))}
      </View>
      <Pressable
        onPress={handleSubmit}
        disabled={text.trim().length === 0}
        style={[styles.submit, text.trim().length === 0 && styles.submitDisabled]}
        accessibilityRole="button"
        testID="submit-request"
      >
        <Text style={styles.submitLabel}>Add request</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
  },
  prompt: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.ink,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    fontSize: 13,
    color: colors.ink,
    minHeight: 40,
  },
  tagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  tagOption: {
    flexGrow: 1,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  tagOptionActive: {
    borderColor: colors.ink,
    backgroundColor: colors.field,
  },
  tagOptionLabel: {
    fontSize: 12,
    color: colors.muted,
  },
  tagOptionLabelActive: {
    color: colors.ink,
    fontWeight: '700',
  },
  submit: {
    alignSelf: 'flex-start',
    backgroundColor: colors.ink,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  submitDisabled: {
    opacity: 0.4,
  },
  submitLabel: {
    color: colors.paper,
    fontWeight: '600',
    fontSize: 12,
  },
});
