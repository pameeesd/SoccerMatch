import React from 'react';
import { StyleSheet, View, type ViewStyle, type StyleProp } from 'react-native';
import { theme } from '@/theme';

export type ContentContainerProps = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  gap?: keyof typeof theme.spacing;
};

/**
 * ContentContainer — Envoltorio de contenido que mantiene espaciados consistentes entre secciones.
 */
export function ContentContainer({ children, style, gap = 4 }: ContentContainerProps) {
  return (
    <View style={[styles.container, { gap: theme.spacing[gap] }, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
});

export default ContentContainer;
