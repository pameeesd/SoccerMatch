import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button } from '@/components/ui/Button';
import { theme } from '@/theme';

export interface LobbyFooterActionsProps {
  onStartMatch(): void;
  onInvite(): void;
}

/**
 * LobbyFooterActions — Botones de acción inferiores para la Sala del Partido ("Iniciar partido", "Invitar").
 */
export function LobbyFooterActions({ onStartMatch, onInvite }: LobbyFooterActionsProps) {
  return (
    <View style={styles.container}>
      <Button
        label="Iniciar partido"
        variant="primary"
        size="lg"
        onPress={onStartMatch}
        style={styles.startButton}
      />
      <Button
        label="Invitar"
        variant="secondary"
        size="lg"
        onPress={onInvite}
        style={styles.inviteButton}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
    paddingVertical: theme.spacing[3],
  },
  startButton: {
    flex: 2,
    backgroundColor: theme.colors.brand.primary,
    borderRadius: theme.radius.pill,
  },
  inviteButton: {
    flex: 1,
    borderRadius: theme.radius.pill,
  },
});

export default LobbyFooterActions;
