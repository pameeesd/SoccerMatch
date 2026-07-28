import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui/Text';
import { theme } from '@/theme';

export type ScreenHeaderProps = {
  title: string;
  subtitle?: string;
  badge?: React.ReactNode;
  rightElement?: React.ReactNode;
};

/**
 * ScreenHeader — Cabecera interna para pantallas del producto.
 */
export function ScreenHeader({ title, subtitle, badge, rightElement }: ScreenHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <View style={styles.titleRow}>
          <Text variant="display.md">{title}</Text>
          {badge}
        </View>
        {subtitle ? (
          <Text variant="body.sm" color="muted" style={styles.subtitle}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {rightElement ? <View style={styles.right}>{rightElement}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing[4],
  },
  left: {
    flex: 1,
    gap: 2,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[2],
  },
  subtitle: {
    marginTop: 2,
  },
  right: {
    marginLeft: theme.spacing[3],
  },
});

export default ScreenHeader;
