import React from 'react';
import { View, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Text, Icon, type IconName } from '@/components/ui';

type ToastType = 'success' | 'error' | 'info' | 'warning';
const TYPE: Record<ToastType, { bg: string; icon: IconName }> = {
  success: { bg: theme.colors.brand.primary, icon: 'circle-check' },
  error: { bg: '#F04438', icon: 'alert-circle' },
  info: { bg: theme.colors.semantic.info, icon: 'info-circle' },
  warning: { bg: theme.colors.semantic.warning, icon: 'alert-triangle' },
};

export function Toast({ message, type = 'success' }: { message: string; type?: ToastType }) {
  const t = TYPE[type];
  return (
    <View style={styles.toast}>
      <View style={[styles.circle, { backgroundColor: t.bg }]}>
        <Icon name={t.icon} size={18} color={theme.colors.text.primary} />
      </View>
      <Text variant="body.md" numberOfLines={2} style={[styles.msg, { fontFamily: theme.fonts.medium }]}>{message}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  toast: {
    flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3],
    backgroundColor: theme.colors.bg.surfaceRaised, borderRadius: 14,
    paddingLeft: theme.spacing[3], paddingTop: theme.spacing[3], paddingRight: 14, paddingBottom: theme.spacing[3],
  },
  circle: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  msg: { flex: 1, color: theme.colors.text.primary },
});
export default Toast;
