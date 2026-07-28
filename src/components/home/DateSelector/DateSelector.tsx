import React from 'react';
import { StyleSheet, ScrollView, View, Pressable } from 'react-native';
import { Text } from '@/components/ui/Text';
import { theme } from '@/theme';
import type { DateSelectorProps, DateItem } from './types';

/**
 * DateSelector — Selector horizontal de fechas reutilizable con soporte para badges y estado activo.
 * Totalmente desacoplado de lógica de negocio o datos.
 */
export function DateSelector({ dates, selected, onSelect }: DateSelectorProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      {dates.map((item) => {
        const isSelected = item.id === selected;
        const isLiveBadge = item.badge === 'live';

        return (
          <Pressable
            key={item.id}
            onPress={() => onSelect(item.id)}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            accessibilityLabel={`${item.label} ${item.subtitle}`}
            style={[
              styles.chip,
              isLiveBadge && styles.liveChip,
              isSelected && styles.selectedChip,
            ]}
          >
            {isLiveBadge ? (
              <View style={styles.liveContent}>
                <View style={styles.liveDot} />
                <Text variant="label.sm" style={styles.liveText}>
                  {item.label}
                </Text>
              </View>
            ) : (
              <View style={styles.dateContent}>
                <Text
                  variant="label.xs"
                  style={[
                    styles.subLabel,
                    isSelected ? styles.selectedSubLabel : styles.inactiveSubLabel,
                  ]}
                >
                  {item.label}
                </Text>
                <Text
                  variant="label.sm"
                  style={[
                    styles.dateLabel,
                    isSelected ? styles.selectedDateLabel : styles.inactiveDateLabel,
                  ]}
                >
                  {item.subtitle}
                </Text>
              </View>
            )}
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: theme.spacing[4],
    gap: theme.spacing[2],
    paddingVertical: theme.spacing[2],
  },
  chip: {
    height: 44,
    paddingHorizontal: theme.spacing[4],
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.bg.surface,
    borderWidth: 1,
    borderColor: theme.colors.border.subtle,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 84,
  },
  selectedChip: {
    backgroundColor: 'rgba(7, 187, 101, 0.12)',
    borderColor: theme.colors.brand.primary,
  },
  liveChip: {
    backgroundColor: 'rgba(7, 187, 101, 0.15)',
    borderColor: 'rgba(7, 187, 101, 0.3)',
  },
  liveContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.brand.accent,
  },
  liveText: {
    color: theme.colors.brand.accent,
    fontWeight: '700',
    fontSize: 12,
  },
  dateContent: {
    alignItems: 'center',
    gap: 2,
  },
  subLabel: {
    fontSize: 10,
    lineHeight: 12,
    textTransform: 'uppercase',
  },
  inactiveSubLabel: {
    color: theme.colors.text.muted,
  },
  selectedSubLabel: {
    color: theme.colors.brand.primary,
    fontWeight: '700',
  },
  dateLabel: {
    fontSize: 13,
    lineHeight: 16,
  },
  inactiveDateLabel: {
    color: theme.colors.text.primary,
  },
  selectedDateLabel: {
    color: theme.colors.text.primary,
    fontWeight: '700',
  },
});

export default DateSelector;
