import React from 'react';
import { StyleSheet, View, Pressable } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { theme } from '@/theme';

export interface ProfileClubCardProps {
  logo?: string;
  title: string;
  subtitle: string;
  ranking?: string;
  borderAccent?: 'gold' | 'blue' | 'none';
  onPress?: () => void;
}

/**
 * ProfileClubCard — Tarjeta de club/equipo/clan reutilizable con iniciales/logo, subtítulo, ranking y borde coloreado.
 */
export function ProfileClubCard({
  logo,
  title,
  subtitle,
  ranking,
  borderAccent = 'none',
  onPress,
}: ProfileClubCardProps) {
  // Obtiene iniciales a partir del título si no se pasa logo URL
  const initials = logo
    ? logo
    : title
        .split(' ')
        .map((w) => w[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();

  const borderColor =
    borderAccent === 'gold'
      ? 'rgba(245, 166, 35, 0.6)'
      : borderAccent === 'blue'
      ? 'rgba(74, 158, 255, 0.6)'
      : theme.colors.border.subtle;

  return (
    <Pressable onPress={onPress} accessibilityRole="button">
      <Card
        level="surface"
        style={[styles.card, { borderColor, borderWidth: borderAccent !== 'none' ? 1.5 : 1 }]}
      >
        <View style={styles.left}>
          <View style={styles.logoCircle}>
            <Text variant="body.sm" style={styles.initialsText}>
              {initials}
            </Text>
          </View>

          <View style={styles.textWrap}>
            <Text variant="body.mdStrong" style={styles.title} numberOfLines={1}>
              {title}
            </Text>
            <Text variant="body.sm" color="muted" numberOfLines={1}>
              {subtitle}
            </Text>
          </View>
        </View>

        {ranking ? (
          <Text variant="body.mdStrong" style={styles.rankingText}>
            {ranking}
          </Text>
        ) : null}
      </Card>
    </Pressable>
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
    marginVertical: theme.spacing[2],
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
    flex: 1,
  },
  logoCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border.subtle,
  },
  initialsText: {
    fontWeight: '700',
    color: theme.colors.text.primary,
  },
  textWrap: {
    gap: 2,
    flex: 1,
  },
  title: {
    color: theme.colors.text.primary,
  },
  rankingText: {
    color: theme.colors.text.primary,
    fontWeight: '700',
    fontSize: 16,
    marginLeft: theme.spacing[2],
  },
});

export default ProfileClubCard;
