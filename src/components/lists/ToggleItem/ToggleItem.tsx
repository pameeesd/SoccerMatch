import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import { Toggle } from '@/components/ui/Toggle';
import { theme } from '@/theme';

export interface ToggleItemProps {
  icon: IconName;
  title: string;
  subtitle?: string;
  value: boolean;
  onChange(value: boolean): void;
  showDivider?: boolean;
}

/**
 * ToggleItem — Fila de configuración con interruptor Toggle del DS.
 */
export function ToggleItem({
  icon,
  title,
  subtitle,
  value,
  onChange,
  showDivider = true,
}: ToggleItemProps) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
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

        <Toggle value={value} onValueChange={onChange} />
      </View>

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
  divider: {
    height: 1,
    backgroundColor: theme.colors.border.subtle,
    marginLeft: theme.spacing[4] + 24 + theme.spacing[3],
  },
});

export default ToggleItem;
