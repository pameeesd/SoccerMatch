import React from 'react';
import { View, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Text } from './Text';
import { Icon } from './Icon';

/**
 * EmptyState — Tier 1. Espejo del componente Figma "EmptyState" (página
 * componentes · estados). El estado vacío es una invitación a actuar:
 * título claro + acción, nunca solo "no hay datos".
 */
export function EmptyState({
  icon = 'ball-football',
  title,
  description,
  action,
}: {
  icon?: React.ComponentProps<typeof Icon>['name'];
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <View style={styles.box}>
      <Icon name={icon} size={48} color={theme.colors.text.muted} />
      <Text variant="headline.sm" style={styles.title}>{title}</Text>
      {description ? (
        <Text variant="body.md" color="muted" style={styles.desc}>{description}</Text>
      ) : null}
      {action ? <View style={styles.action}>{action}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', paddingVertical: theme.spacing[12], paddingHorizontal: theme.spacing[6] },
  title: { marginTop: theme.spacing[6], textAlign: 'center' },  // DS: gap-24 icon→texto
  desc: { marginTop: 6, textAlign: 'center' },                  // DS: gap-6 título→mensaje
  action: { marginTop: theme.spacing[6] },                      // DS: gap-24 texto→CTA
});
export default EmptyState;
