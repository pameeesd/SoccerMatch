import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui/Text';
import { Icon } from '@/components/ui/Icon';
import { theme } from '@/theme';

type Props = {
  message?: string | null;
};

/**
 * FormError — Banner estandarizado de feedback visual para errores de validación de formulario o API.
 */
export function FormError({ message }: Props) {
  if (!message) return null;

  return (
    <View style={styles.container}>
      <Icon name="alert-circle" size={18} color={theme.colors.semantic.danger} />
      <Text variant="body.sm" style={styles.text}>
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[2],
    backgroundColor: 'rgba(239, 68, 68, 0.1)', // danger @ 10%
    borderColor: theme.colors.semantic.danger,
    borderWidth: 1,
    borderRadius: theme.radius.md,
    paddingHorizontal: theme.spacing[3],
    paddingVertical: theme.spacing[2],
  },
  text: {
    color: theme.colors.semantic.danger,
    flex: 1,
  },
});

export default FormError;
