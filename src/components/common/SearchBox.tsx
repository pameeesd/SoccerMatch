import React from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';
import { theme } from '../../theme/theme';

interface SearchBoxProps {
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
}

export const SearchBox: React.FC<SearchBoxProps> = ({
  placeholder = 'Busca un partido, jugador o equipo',
  value,
  onChangeText,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🔍</Text>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.text.inverse}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.bg.searchPill,
    borderRadius: theme.radius.pill,
    height: 34,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing[3],
    marginVertical: theme.spacing[2],
  },
  icon: {
    fontSize: 12,
    marginRight: 6,
  },
  input: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
    color: theme.colors.text.inverse,
    letterSpacing: 0.5,
  },
});
