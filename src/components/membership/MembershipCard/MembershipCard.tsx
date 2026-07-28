import React from 'react';
import { StyleSheet, View, Pressable } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Badge } from '@/components/ui/Badge';
import { theme } from '@/theme';

export interface MembershipCardProps {
  icon: IconName;
  title: string;
  description: string;
  badge?: string;
  selected?: boolean;
  onPress?: () => void;
}

/**
 * MembershipCard — Tarjeta reutilizable para seleccionar opción de plan/membresía (Jugador, Entrenador, Sede, Organización).
 */
export function MembershipCard({
  icon,
  title,
  description,
  badge,
  selected = false,
  onPress,
}: MembershipCardProps) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={title}>
      <Card
        level="surface"
        style={[
          styles.card,
          selected ? styles.cardSelected : styles.cardDefault,
        ]}
      >
        <View style={styles.left}>
          <View style={[styles.iconCircle, selected && styles.iconCircleSelected]}>
            <Icon
              name={icon}
              size="md"
              color={selected ? theme.colors.brand.primary : theme.colors.text.primary}
            />
          </View>

          <View style={styles.textWrap}>
            <View style={styles.titleRow}>
              <Text variant="body.mdStrong" style={styles.title}>
                {title}
              </Text>
              {badge ? <Badge label={badge} tone="brand" /> : null}
            </View>

            <Text variant="body.sm" color="muted" numberOfLines={2}>
              {description}
            </Text>
          </View>
        </View>

        <Icon name="chevron-right" size="sm" color={theme.colors.text.muted} />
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
    borderWidth: 1.5,
    marginVertical: theme.spacing[2],
  },
  cardDefault: {
    borderColor: theme.colors.border.default,
  },
  cardSelected: {
    borderColor: theme.colors.brand.primary,
    backgroundColor: 'rgba(25, 226, 140, 0.04)',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
    flex: 1,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border.subtle,
  },
  iconCircleSelected: {
    borderColor: theme.colors.brand.primary,
    backgroundColor: 'rgba(25, 226, 140, 0.12)',
  },
  textWrap: {
    gap: 2,
    flex: 1,
    paddingRight: theme.spacing[2],
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[2],
  },
  title: {
    color: theme.colors.text.primary,
  },
});

export default MembershipCard;
