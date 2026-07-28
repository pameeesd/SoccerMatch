import React from 'react';
import { View, StyleSheet } from 'react-native';
import { theme } from '@/theme';

/** Divider — separador hairline (Tier 1). */
export function Divider({ inset = 0 }: { inset?: number }) {
  return (
    <View
      style={{
        height: StyleSheet.hairlineWidth,
        backgroundColor: theme.colors.border.subtle,
        marginHorizontal: inset,
      }}
    />
  );
}
export default Divider;
