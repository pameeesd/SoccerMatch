import React from 'react';
import { View, TextInput as RNTextInput, Text, StyleSheet, TextInputProps as RNTextInputProps } from 'react-native';
import { theme } from '../../theme/theme';

interface TextInputProps extends RNTextInputProps {
  label?: string;
  error?: string;
}

export const TextInput: React.FC<TextInputProps> = ({ label, error, style, ...props }) => {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <RNTextInput
        style={[styles.input, error ? styles.inputError : null, style]}
        placeholderTextColor={theme.colors.text.muted}
        {...props}
      />
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing[4],
    width: '100%',
  },
  label: {
    color: theme.colors.text.secondary,
    fontSize: 13,
    marginBottom: theme.spacing[1],
    fontWeight: '600',
  },
  input: {
    backgroundColor: theme.colors.bg.sunken,
    color: theme.colors.text.primary,
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border.default,
    fontSize: 15,
  },
  inputError: {
    borderColor: theme.colors.semantic.danger,
  },
  errorText: {
    color: theme.colors.semantic.danger,
    fontSize: 12,
    marginTop: theme.spacing[1],
  },
});
