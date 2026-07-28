import React from 'react';
import { StyleSheet, KeyboardAvoidingView, Platform, type ViewStyle, type StyleProp } from 'react-native';

export type KeyboardContainerProps = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  keyboardVerticalOffset?: number;
};

/**
 * KeyboardContainer — Wrapper adaptativo KeyboardAvoidingView para formularios en iOS y Android.
 */
export function KeyboardContainer({
  children,
  style,
  keyboardVerticalOffset = 0,
}: KeyboardContainerProps) {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={keyboardVerticalOffset}
      style={[styles.container, style]}
    >
      {children}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default KeyboardContainer;
