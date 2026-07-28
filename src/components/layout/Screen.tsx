import React from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  type ScrollViewProps,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '@/theme';

type Edge = 'top' | 'bottom';

type Props = {
  children: React.ReactNode;
  /** Si scrollea (default true). Usar false para pantallas con FlatList propio o layout fijo. */
  scroll?: boolean;
  /** Padding horizontal por token. Default 4 (16dp). null = sin padding. */
  px?: keyof typeof theme.spacing | null;
  /** Qué bordes respetan safe area. Default ['top','bottom']. */
  edges?: Edge[];
  style?: ViewStyle;
  contentContainerStyle?: ScrollViewProps['contentContainerStyle'];
};

/**
 * Screen
 * -------------------------------------------------------------------------
 * Contenedor base de cada pantalla. Aplica safe-area insets explícitas
 * (capa 5 del spec) y deja el fondo transparente para que el <FondoHero>
 * del layout raíz se vea por debajo. Centraliza el patrón scroll vs. fijo
 * (capa 6 del spec).
 */
export function Screen({
  children,
  scroll = true,
  px = 4,
  edges = ['top', 'bottom'],
  style,
  contentContainerStyle,
}: Props) {
  const insets = useSafeAreaInsets();

  const padding: ViewStyle = {
    paddingTop: edges.includes('top') ? insets.top : 0,
    paddingBottom: edges.includes('bottom') ? insets.bottom : 0,
    paddingHorizontal: px === null ? 0 : theme.spacing[px],
  };

  if (scroll) {
    return (
      <ScrollView
        style={[styles.flex, style]}
        contentContainerStyle={[padding, contentContainerStyle]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    );
  }

  return <View style={[styles.flex, padding, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: 'transparent' },
});

export default Screen;
