import React from 'react';
import { StyleSheet, View, Pressable } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { theme } from '@/theme';

export type MatchType = 'open' | 'versus';

export interface MatchTypeSelectorProps {
  value: MatchType;
  onChange(value: MatchType): void;
}

/**
 * MatchTypeSelector — Selector de tipo de partido ("Abierto" vs "Equipo vs equipo").
 */
export function MatchTypeSelector({ value, onChange }: MatchTypeSelectorProps) {
  const isOpen = value === 'open';

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.flex}
        onPress={() => onChange('open')}
        accessibilityRole="button"
        accessibilityLabel="Partido Abierto"
      >
        <Card
          level="surface"
          style={[styles.optionCard, isOpen ? styles.selectedCard : styles.defaultCard]}
        >
          <Text variant="body.mdStrong" style={[styles.title, isOpen && styles.selectedTitle]}>
            Abierto
          </Text>
          <Text variant="body.sm" color="muted" style={styles.subtitle}>
            Cualquiera puede unirse
          </Text>
        </Card>
      </Pressable>

      <Pressable
        style={styles.flex}
        onPress={() => onChange('versus')}
        accessibilityRole="button"
        accessibilityLabel="Equipo vs equipo"
      >
        <Card
          level="surface"
          style={[styles.optionCard, !isOpen ? styles.selectedCard : styles.defaultCard]}
        >
          <Text variant="body.mdStrong" style={[styles.title, !isOpen && styles.selectedTitle]}>
            Equipo vs equipo
          </Text>
          <Text variant="body.sm" color="muted" style={styles.subtitle}>
            Desafía a otro equipo
          </Text>
        </Card>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: theme.spacing[3],
    marginVertical: theme.spacing[2],
  },
  flex: {
    flex: 1,
  },
  optionCard: {
    padding: theme.spacing[4],
    backgroundColor: theme.colors.bg.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1.5,
    minHeight: 84,
    justifyContent: 'center',
    gap: 4,
  },
  defaultCard: {
    borderColor: theme.colors.border.default,
  },
  selectedCard: {
    borderColor: theme.colors.brand.primary,
    backgroundColor: 'rgba(25, 226, 140, 0.04)',
  },
  title: {
    color: theme.colors.text.primary,
  },
  selectedTitle: {
    color: theme.colors.brand.primary,
  },
  subtitle: {
    fontSize: 12,
    lineHeight: 16,
  },
});

export default MatchTypeSelector;
