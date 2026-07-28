import React from 'react';
import { StyleSheet, View, type ViewStyle, type StyleProp } from 'react-native';
import { theme } from '@/theme';

export type PageContainerProps = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  paddingHorizontal?: keyof typeof theme.spacing;
};

/**
 * PageContainer — Contenedor estándar de página con paddings laterales coherentes con el DS.
 */
export function PageContainer({
  children,
  style,
  paddingHorizontal = 4,
}: PageContainerProps) {
  const px = theme.spacing[paddingHorizontal];

  return <View style={[styles.container, { paddingHorizontal: px }, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default PageContainer;
