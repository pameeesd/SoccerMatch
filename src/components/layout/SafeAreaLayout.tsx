import React from 'react';
import { StyleSheet, View, type ViewStyle, type StyleProp } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export type SafeAreaLayoutProps = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  top?: boolean;
  bottom?: boolean;
};

/**
 * SafeAreaLayout — Contenedor estructural que respeta insets de dispositivos con notch o isla dinámica.
 */
export function SafeAreaLayout({
  children,
  style,
  top = true,
  bottom = true,
}: SafeAreaLayoutProps) {
  const insets = useSafeAreaInsets();

  const insetStyle: ViewStyle = {
    paddingTop: top ? insets.top : 0,
    paddingBottom: bottom ? insets.bottom : 0,
  };

  return <View style={[styles.container, insetStyle, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default SafeAreaLayout;
