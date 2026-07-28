import React from 'react';
import { StyleSheet, Pressable } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import { theme } from '@/theme';

export interface DangerActionProps {
  icon?: IconName;
  label: string;
  onPress?: () => void;
}

/**
 * DangerAction — Tarjeta reutilizable para acciones destructivas del DS (ej: Cerrar sesión, Eliminar cuenta).
 */
export function DangerAction({
  icon = 'alert-circle',
  label,
  onPress,
}: DangerActionProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={styles.pressable}
    >
      <Card level="surface" style={styles.card}>
        <Icon name={icon} size="md" color={theme.colors.semantic.danger} />
        <Text variant="body.mdStrong" style={styles.label}>
          {label}
        </Text>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    width: '100%',
    marginTop: theme.spacing[4],
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    gap: theme.spacing[3],
    backgroundColor: theme.colors.bg.surface,
    borderRadius: theme.radius.lg,
  },
  label: {
    color: theme.colors.semantic.danger,
  },
});

export default DangerAction;
