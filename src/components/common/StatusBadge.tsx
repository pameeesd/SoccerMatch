import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../../theme/theme';

interface StatusBadgeProps {
  status: 'active' | 'pending' | 'completed' | 'cancelled' | 'live' | 'suspended';
  label: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, label }) => {
  const getColor = () => {
    switch (status) {
      case 'active': return theme.colors.semantic.success;
      case 'live': return theme.colors.brand.accent;
      case 'pending': return theme.colors.semantic.warning;
      case 'suspended': return theme.colors.semantic.warning;
      case 'completed': return theme.colors.semantic.info;
      case 'cancelled': return theme.colors.semantic.danger;
      default: return theme.colors.text.muted;
    }
  };

  const color = getColor();

  return (
    <View style={[styles.badge, { backgroundColor: color + '20', borderColor: color }]}>
      <Text style={[styles.text, { color }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: theme.spacing[2],
    paddingVertical: 2,
    borderRadius: theme.radius.sm,
    borderWidth: 1,
  },
  text: {
    fontSize: 11,
    fontWeight: '700',
  },
});
