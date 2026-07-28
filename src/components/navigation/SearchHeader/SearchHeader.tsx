import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Input } from '@/components/ui/Input';
import { Icon } from '@/components/ui/Icon';
import { theme } from '@/theme';

export type SearchHeaderProps = {
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  actions?: React.ReactNode;
};

/**
 * SearchHeader — Composite de navegación para cabeceras de búsqueda reutilizable.
 * Solo contiene UI; la lógica de filtrado o búsqueda es responsabilidad del contenedor.
 */
export function SearchHeader({
  placeholder = 'Buscar en SoccerMatch...',
  value,
  onChangeText,
  actions,
}: SearchHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.inputWrap}>
        <Input
          placeholder={placeholder}
          value={value}
          onChangeText={onChangeText}
          leading={<Icon name="search" size="sm" color={theme.colors.text.muted} />}
        />
      </View>
      {actions ? <View style={styles.actions}>{actions}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[2],
  },
  inputWrap: {
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[2],
  },
});

export default SearchHeader;
