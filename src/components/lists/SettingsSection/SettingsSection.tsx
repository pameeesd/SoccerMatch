import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui/Text';
import { Card } from '@/components/ui/Card';
import { theme } from '@/theme';

export interface SettingsSectionProps {
  title: string;
  children: React.ReactNode;
}

/**
 * SettingsSection — Agrupador de opciones de configuración con título de sección y tarjeta contenedora.
 */
export function SettingsSection({ title, children }: SettingsSectionProps) {
  return (
    <View style={styles.container}>
      <Text variant="label.xs" color="muted" style={styles.sectionTitle}>
        {title}
      </Text>
      <Card level="surface" style={styles.card}>
        {children}
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing[2],
    marginTop: theme.spacing[2],
  },
  sectionTitle: {
    textTransform: 'uppercase',
    paddingHorizontal: theme.spacing[1],
  },
  card: {
    padding: 0,
    overflow: 'hidden',
    backgroundColor: theme.colors.bg.surface,
    borderRadius: theme.radius.lg,
  },
});

export default SettingsSection;
