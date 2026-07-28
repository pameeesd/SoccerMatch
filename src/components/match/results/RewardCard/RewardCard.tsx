import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { Icon, type IconName } from '@/components/ui/Icon';
import { theme } from '@/theme';

export interface RewardCardProps {
  icon?: IconName;
  emoji?: string;
  title: string;
  valueText: string;
  valueColor?: string;
}

/**
 * RewardCard — Tarjeta de recompensa obtenida tras el partido (Experiencia, Victoria registrada, etc.).
 */
export function RewardCard({
  icon,
  emoji,
  title,
  valueText,
  valueColor = theme.colors.brand.primary,
}: RewardCardProps) {
  return (
    <Card level="surface" style={styles.card}>
      <View style={styles.left}>
        {emoji ? (
          <Text style={styles.emoji}>{emoji}</Text>
        ) : icon ? (
          <Icon name={icon} size="sm" color={theme.colors.brand.primary} />
        ) : null}

        <Text variant="body.sm" style={styles.title} numberOfLines={1}>
          {title}
        </Text>
      </View>

      <Text variant="body.mdStrong" style={[styles.value, { color: valueColor }]}>
        {valueText}
      </Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    backgroundColor: theme.colors.bg.surface,
    borderRadius: theme.radius.lg,
    marginVertical: theme.spacing[1],
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
    flex: 1,
  },
  emoji: {
    fontSize: 16,
  },
  title: {
    color: theme.colors.text.primary,
  },
  value: {
    fontWeight: '700',
  },
});

export default RewardCard;
