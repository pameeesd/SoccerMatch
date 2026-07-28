import React from 'react';
import { StyleSheet, View, Pressable } from 'react-native';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import { theme } from '@/theme';

export interface MatchSettingRowProps {
  icon: IconName;
  title: string;
  value?: string;
  onPress?: () => void;
  showDivider?: boolean;
}

/**
 * MatchSettingRow — Fila reutilizable de configuración para la creación de partidos (Fecha, Sede, Invitar).
 */
export function MatchSettingRow({
  icon,
  title,
  value,
  onPress,
  showDivider = true,
}: MatchSettingRowProps) {
  return (
    <View style={styles.wrapper}>
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={title}
        style={styles.container}
      >
        <View style={styles.left}>
          <Icon name={icon} size="md" color={theme.colors.text.secondary} />
          <Text variant="body.md" style={styles.title}>
            {title}
          </Text>
        </View>

        <View style={styles.right}>
          {value ? (
            <Text variant="body.sm" color="muted">
              {value}
            </Text>
          ) : null}
          <Icon name="arrow-right" size="sm" color={theme.colors.text.muted} />
        </View>
      </Pressable>

      {showDivider ? <View style={styles.divider} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
    flex: 1,
  },
  title: {
    color: theme.colors.text.primary,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[2],
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.border.subtle,
    marginLeft: theme.spacing[4] + 24 + theme.spacing[3],
  },
});

export default MatchSettingRow;
