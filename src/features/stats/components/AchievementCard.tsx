import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { Icon } from '@/components/ui/Icon';
import { theme } from '@/theme';
import type { Achievement } from '../types/stats.types';

export interface AchievementCardProps {
  achievement: Achievement;
}

const RARITY_COLORS = {
  comun: '#00D46A',
  poco_comun: '#00A3FF',
  raro: '#9D00FF',
  legendario: '#FF9900',
};

/**
 * AchievementCard — Tarjetas de logros con bordes neón 1:1 con Figma.
 * Muestra el progreso (e.g. 4/7), insignia de EXP y estado de bloqueo.
 */
export function AchievementCard({ achievement }: AchievementCardProps) {
  const color = RARITY_COLORS[achievement.rarity] || theme.colors.brand.primary;
  const isUnlocked = achievement.isUnlocked;
  const progressRatio = Math.min(1, achievement.progress / achievement.total);

  return (
    <Card
      level="surface"
      style={[
        styles.card,
        { borderColor: isUnlocked ? color : 'rgba(255, 255, 255, 0.08)' },
        !isUnlocked && styles.lockedCard,
      ]}
    >
      {/* Insignia / Ícono */}
      <View style={styles.topRow}>
        <View style={[styles.iconWrap, { backgroundColor: isUnlocked ? `${color}20` : 'rgba(255, 255, 255, 0.05)' }]}>
          <Icon
            name={isUnlocked ? 'star' : 'lock'}
            size="sm"
            color={isUnlocked ? color : theme.colors.text.muted}
          />
        </View>
        <View style={[styles.expBadge, { backgroundColor: `${color}25` }]}>
          <Text variant="label.xs" style={[styles.expText, { color }]}>
            +{achievement.exp} EXP
          </Text>
        </View>
      </View>

      {/* Título y Descripción */}
      <View style={styles.textGroup}>
        <Text variant="body.mdStrong" style={styles.title} numberOfLines={1}>
          {achievement.title}
        </Text>
        <Text variant="body.sm" color="muted" style={styles.description} numberOfLines={2}>
          {achievement.description}
        </Text>
      </View>

      {/* Barra de Progreso */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBarTrack}>
          <View
            style={[
              styles.progressBarFill,
              { width: `${progressRatio * 100}%`, backgroundColor: color },
            ]}
          />
        </View>
        <Text variant="label.xs" color="muted" style={styles.progressText}>
          {achievement.progress}/{achievement.total}
        </Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 156,
    padding: theme.spacing[3],
    backgroundColor: theme.colors.bg.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1.5,
    gap: theme.spacing[2],
  },
  lockedCard: {
    opacity: 0.6,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  expBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: theme.radius.pill,
  },
  expText: {
    fontSize: 9,
    fontWeight: '700',
  },
  textGroup: {
    gap: 2,
    height: 48,
  },
  title: {
    color: theme.colors.text.primary,
    fontSize: 13,
  },
  description: {
    fontSize: 10,
    lineHeight: 13,
  },
  progressContainer: {
    gap: 4,
    marginTop: 4,
  },
  progressBarTrack: {
    height: 4,
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 2,
  },
  progressText: {
    fontSize: 9,
    textAlign: 'right',
  },
});

export default AchievementCard;
