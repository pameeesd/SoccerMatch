import React from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Text, Icon, type IconName } from '@/components/ui';

export function ErrorState({
  title = 'Sin conexión',
  description = 'No pudimos cargar el contenido. Revisa tu conexión e inténtalo de nuevo.',
  icon = 'alert-triangle',
  retryLabel = 'Reintentar',
  onRetry,
}: {
  title?: string; description?: string; icon?: IconName; retryLabel?: string; onRetry?: () => void;
}) {
  return (
    <View style={styles.wrap}>
      <Icon name={icon} size={52} color="rgba(255,255,255,0.4)" />
      <View style={styles.texts}>
        <Text variant="headline.sm" style={styles.center}>{title}</Text>
        <Text variant="body.md" color="muted" style={styles.center}>{description}</Text>
      </View>
      {onRetry ? (
        <Pressable onPress={onRetry} accessibilityRole="button" style={styles.retry}>
          <Text variant="label.md" style={{ color: theme.colors.text.primary }}>{retryLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: theme.spacing[6], paddingHorizontal: 40, backgroundColor: '#1A1D1C' },
  texts: { alignItems: 'center', gap: 6, maxWidth: 260 },
  center: { textAlign: 'center' },
  retry: { height: 42, borderRadius: theme.radius.pill, paddingHorizontal: 24, backgroundColor: theme.colors.brand.primary, alignItems: 'center', justifyContent: 'center' },
});
export default ErrorState;
