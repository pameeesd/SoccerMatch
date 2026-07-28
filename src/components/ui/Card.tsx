import React from 'react';
import { View, StyleSheet, type ViewProps, type ViewStyle, type StyleProp } from 'react-native';
import { theme } from '@/theme';

type Props = ViewProps & {
  /** Nivel de superficie. Default "surface". */
  level?: 'surface' | 'raised' | 'sunken';
  /** Padding por token. Default 4 (16dp). */
  p?: keyof typeof theme.spacing;
  bordered?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** Card — superficie base (Tier 1). Fondo por token + radio lg. */
export function Card({ level = 'surface', p = 4, bordered = true, style, ...rest }: Props) {
  const bg = {
    surface: theme.colors.bg.surface,
    raised: theme.colors.bg.surfaceRaised,
    sunken: theme.colors.bg.sunken,
  }[level];
  return (
    <View
      style={[
        styles.base,
        { backgroundColor: bg, padding: theme.spacing[p] },
        bordered && { borderWidth: 1, borderColor: theme.colors.border.subtle },
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({ base: { borderRadius: theme.radius.lg } });
export default Card;
