import React from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Text } from './Text';

/**
 * SegmentedControl — Tier 1. Espejo del componente Figma `Segmented Control`
 * (DS, 787:225). Track pill alto 40 sobre bg/sunken (padding 4); segmentos de
 * igual ancho, alto 32. Activo = pill brand.primary + texto blanco; inactivo =
 * sin fondo + texto text.secondary. Texto label.md.
 */
export function SegmentedControl({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: number;
  onChange?: (index: number) => void;
}) {
  return (
    <View style={styles.track}>
      {options.map((opt, i) => {
        const active = i === value;
        return (
          <Pressable
            key={`${opt}-${i}`}
            onPress={() => onChange?.(i)}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            style={[styles.segment, active && styles.segmentActive]}
          >
            <Text variant="label.md" style={{ color: active ? theme.colors.text.primary : theme.colors.text.secondary }}>
              {opt}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    height: 40,
    padding: 4,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.bg.sunken, // #1F2322
  },
  segment: { flex: 1, height: 32, borderRadius: theme.radius.pill, alignItems: 'center', justifyContent: 'center' },
  segmentActive: { backgroundColor: theme.colors.brand.primary },
});
export default SegmentedControl;
