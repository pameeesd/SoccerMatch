import React from 'react';
import { StyleSheet, Pressable } from 'react-native';
import { Icon } from '@/components/ui/Icon';
import { theme } from '@/theme';

export interface CreateMatchFABProps {
  onPress(): void;
}

/**
 * CreateMatchFAB — Botón flotante "+" para iniciar la creación de un nuevo partido.
 * Posicionado flotando al frente sobre la esquina inferior derecha.
 */
export function CreateMatchFAB({ onPress }: CreateMatchFABProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Crear nuevo partido"
      style={styles.fab}
    >
      <Icon name="plus" size="lg" color={theme.colors.text.inverse} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    bottom: 80,
    right: theme.spacing[4],
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.brand.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    zIndex: 100,
  },
});

export default CreateMatchFAB;
