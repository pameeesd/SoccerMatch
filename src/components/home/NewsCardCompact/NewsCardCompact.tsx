import React from 'react';
import { StyleSheet, View, Pressable } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import { theme } from '@/theme';

export interface NewsCardCompactProps {
  icon: IconName;
  title: string;
  subtitle: string;
  onPress?: () => void;
}

/**
 * NewsCardCompact — Tarjeta compacta de noticia reutilizable del DS.
 */
export function NewsCardCompact({ icon, title, subtitle, onPress }: NewsCardCompactProps) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button">
      <Card level="surface" style={styles.card}>
        <View style={styles.iconContainer}>
          <Icon name={icon} size="md" color={theme.colors.brand.primary} />
        </View>
        <View style={styles.textContainer}>
          <Text variant="body.mdStrong" style={styles.title} numberOfLines={1}>
            {title}
          </Text>
          <Text variant="body.sm" color="muted" numberOfLines={1}>
            {subtitle}
          </Text>
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing[3],
    gap: theme.spacing[3],
    backgroundColor: theme.colors.bg.surface,
    borderRadius: theme.radius.lg,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    flex: 1,
    gap: 2,
  },
  title: {
    color: theme.colors.text.primary,
  },
});

export default NewsCardCompact;
