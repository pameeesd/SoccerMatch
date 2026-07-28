import React from 'react';
import { View, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Screen } from './Screen';
import { Text } from '@/components/ui/Text';

/**
 * PlaceholderScreen
 * -------------------------------------------------------------------------
 * Marcador para rutas que existen en el árbol de navegación pero cuya feature
 * todavía no se construye. Reemplazar por el <XScreen> real desde la feature
 * correspondiente cuando se implemente. Solo de andamiaje.
 */
export function PlaceholderScreen({
  title,
  hint,
  edges,
}: {
  title: string;
  hint?: string;
  /** Bordes con safe-area. Default (sin pasar nada) = ['top','bottom']. Útil
   *  pasar ['bottom'] cuando la pantalla vive bajo top-tabs que ya cubren el top. */
  edges?: ('top' | 'bottom')[];
}) {
  return (
    <Screen edges={edges}>
      <View style={styles.box}>
        <Text variant="headline.md">{title}</Text>
        {hint ? (
          <Text variant="body.sm" color="muted" style={styles.hint}>
            {hint}
          </Text>
        ) : null}
        <Text variant="label.xs" color="disabled" style={styles.tag}>
          Pantalla por implementar
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  box: { paddingTop: theme.spacing[16], gap: theme.spacing[2] },
  hint: { marginTop: theme.spacing[1] },
  tag: { marginTop: theme.spacing[4] },
});

export default PlaceholderScreen;
