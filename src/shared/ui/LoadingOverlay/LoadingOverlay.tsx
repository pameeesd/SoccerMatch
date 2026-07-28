import React from 'react';
import { StyleSheet, View, ActivityIndicator } from 'react-native';
import { Text } from '@/components/ui/Text';
import { theme } from '@/theme';

type Props = {
  visible: boolean;
  message?: string;
};

/**
 * LoadingOverlay — Overlay transparente de carga global o local con spinner.
 */
export function LoadingOverlay({ visible, message = 'Cargando...' }: Props) {
  if (!visible) return null;

  return (
    <View style={styles.overlay}>
      <View style={styles.box}>
        <ActivityIndicator size="large" color={theme.colors.brand.primary} />
        {message ? (
          <Text variant="body.sm" color="secondary" style={styles.message}>
            {message}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: theme.colors.bg.overlay,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 999,
  },
  box: {
    backgroundColor: theme.colors.bg.surfaceRaised,
    borderRadius: theme.radius.lg,
    paddingHorizontal: theme.spacing[6],
    paddingVertical: theme.spacing[5],
    alignItems: 'center',
    gap: theme.spacing[3],
    minWidth: 160,
  },
  message: {
    textAlign: 'center',
  },
});

export default LoadingOverlay;
