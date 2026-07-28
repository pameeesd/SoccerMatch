import React from 'react';
import { StyleSheet, View, Pressable } from 'react-native';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import { theme } from '@/theme';

export interface SettingsItemProps {
  icon: IconName;
  title: string;
  subtitle?: string;
  value?: string;
  onPress?: () => void;
  showDivider?: boolean;
}

/**
 * SettingsItem — Fila estándar de ajustes con ícono, título, valor/subtítulo opcional y flecha derecha.
 */
export function SettingsItem({
  icon,
  title,
  subtitle,
  value,
  onPress,
  showDivider = true,
}: SettingsItemProps) {
  return (
    <View style={styles.wrapper}>
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={title}
        style={styles.container}
      >
        <View style={styles.left}>
          <Icon name={icon} size="md" color={theme.colors.text.primary} />
          <View style={styles.textWrap}>
            <Text variant="body.md" style={styles.title}>
              {title}
            </Text>
            {subtitle ? (
              <Text variant="body.sm" color="muted">
                {subtitle}
              </Text>
            ) : null}
          </View>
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
  textWrap: {
    gap: 2,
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
    marginLeft: theme.spacing[4] + 24 + theme.spacing[3], // Alinhado con el inicio del texto
  },
});

export default SettingsItem;
