import React from 'react';
import { StyleSheet, View, Pressable } from 'react-native';
import { Text } from '@/components/ui/Text';
import { theme } from '@/theme';

export interface SportModeSelectorProps {
  modes?: string[];
  selected: string;
  onSelect(mode: string): void;
}

const DEFAULT_MODES = ['Fútbol 5', 'Fútbol 7', 'Fútbol 11'];

/**
 * SportModeSelector — Selector de modalidad deportiva (Fútbol 5, Fútbol 7, Fútbol 11).
 */
export function SportModeSelector({
  modes = DEFAULT_MODES,
  selected,
  onSelect,
}: SportModeSelectorProps) {
  return (
    <View style={styles.container}>
      {modes.map((mode) => {
        const isSelected = selected === mode;
        return (
          <Pressable
            key={mode}
            onPress={() => onSelect(mode)}
            accessibilityRole="button"
            accessibilityLabel={`Modalidad ${mode}`}
            style={[styles.chip, isSelected ? styles.selectedChip : styles.defaultChip]}
          >
            <Text
              variant="body.sm"
              style={[styles.chipText, isSelected ? styles.selectedText : styles.defaultText]}
            >
              {mode}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[2],
    marginVertical: theme.spacing[2],
  },
  chip: {
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[2],
    borderRadius: theme.radius.pill,
    borderWidth: 1,
  },
  defaultChip: {
    backgroundColor: theme.colors.bg.sunken,
    borderColor: theme.colors.border.subtle,
  },
  selectedChip: {
    backgroundColor: theme.colors.brand.primary,
    borderColor: theme.colors.brand.primary,
  },
  chipText: {
    fontWeight: '600',
  },
  defaultText: {
    color: theme.colors.text.secondary,
  },
  selectedText: {
    color: theme.colors.text.inverse,
    fontWeight: '700',
  },
});

export default SportModeSelector;
