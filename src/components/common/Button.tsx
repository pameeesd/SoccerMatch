import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, TouchableOpacityProps } from 'react-native';
import { theme } from '../../theme/theme';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  loading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  variant = 'primary',
  loading = false,
  disabled,
  style,
  ...props
}) => {
  const getBg = () => {
    if (disabled) return theme.colors.text.disabled;
    switch (variant) {
      case 'primary': return theme.colors.brand.primary;
      case 'secondary': return theme.colors.bg.surfaceRaised;
      case 'danger': return theme.colors.semantic.danger;
      case 'outline': return 'transparent';
      default: return theme.colors.brand.primary;
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: getBg() },
        variant === 'outline' && styles.outline,
        style,
      ]}
      disabled={disabled || loading}
      activeOpacity={0.8}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={theme.colors.text.primary} />
      ) : (
        <Text style={[styles.text, variant === 'outline' && { color: theme.colors.brand.primary }]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: theme.spacing[4],
    paddingHorizontal: theme.spacing[6],
    borderRadius: theme.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outline: {
    borderWidth: 1,
    borderColor: theme.colors.brand.primary,
  },
  text: {
    color: theme.colors.text.primary,
    fontSize: 16,
    fontWeight: '700',
  },
});
