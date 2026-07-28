import React from 'react';
import { Pressable, View, StyleSheet, type TextStyle } from 'react-native';
import { theme } from '@/theme';
import { Text } from './Text';

type Variant = 'bright' | 'pressed';

/**
 * Tabs — Tier 1. Dos variantes del DS, con métricas y tipografía propias:
 *  - 'bright'  (961:71): texto 13/18, inactivo Medium / activo SemiBold blanco,
 *               subrayado brand.primary; pt-10 + gap-8 al subrayado.
 *  - 'pressed' (1049:330): texto 14/20 SemiBold, activo brand.primaryPressed,
 *               inactivo blanco; tira compacta h-26.
 */
const CFG: Record<Variant, {
  size: number; lh: number; padTop: number; padBottom: number;
  fontActive: string; fontInactive: string;
  colorActive: string; colorInactive: string; underline: string;
}> = {
  bright: {
    size: 13, lh: 18, padTop: 10, padBottom: 8,
    fontActive: theme.fonts.semibold, fontInactive: theme.fonts.medium,
    colorActive: theme.colors.text.primary, colorInactive: theme.colors.text.muted,
    underline: theme.colors.brand.primary,
  },
  pressed: {
    size: 14, lh: 20, padTop: 0, padBottom: 4,
    fontActive: theme.fonts.semibold, fontInactive: theme.fonts.semibold,
    colorActive: theme.colors.brand.primaryPressed, colorInactive: theme.colors.text.primary,
    underline: theme.colors.brand.primaryPressed,
  },
};

export function Tabs({ items, activeIndex, onChange, variant = 'bright' }: {
  items: string[]; activeIndex: number; onChange?: (i: number) => void; variant?: Variant;
}) {
  const cfg = CFG[variant];
  return (
    <View style={styles.row}>
      {items.map((it, i) => {
        const on = i === activeIndex;
        const textStyle: TextStyle = {
          fontFamily: on ? cfg.fontActive : cfg.fontInactive,
          fontSize: cfg.size,
          lineHeight: cfg.lh,
          color: on ? cfg.colorActive : cfg.colorInactive,
        };
        return (
          <Pressable
            key={`${it}-${i}`}
            onPress={() => onChange?.(i)}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            style={[
              styles.item,
              { paddingTop: cfg.padTop, paddingBottom: cfg.padBottom, borderBottomColor: on ? cfg.underline : 'transparent' },
            ]}
          >
            <Text style={textStyle}>{it}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 30, paddingHorizontal: theme.spacing[4] },
  item: { borderBottomWidth: 2 },
});
export default Tabs;
