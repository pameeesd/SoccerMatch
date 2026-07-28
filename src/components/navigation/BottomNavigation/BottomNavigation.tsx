import React from 'react';
import { StyleSheet, View } from 'react-native';
import { theme } from '@/theme';
import { BottomNavigationItem } from './BottomNavigationItem';
import type { BottomNavigationProps, BottomTab, BottomNavigationItemProps } from './types';

const TABS_CONFIG: Array<{ tab: BottomTab; label: string; iconName: BottomNavigationItemProps['iconName'] }> = [
  { tab: 'home', label: 'Inicio', iconName: 'home' },
  { tab: 'matches', label: 'Partidos', iconName: 'soccer-field' },
  { tab: 'stats', label: 'Stats', iconName: 'chart-bar' },
  { tab: 'profile', label: 'Perfil', iconName: 'user' },
];

/**
 * BottomNavigation — Componente de navegación inferior reutilizable.
 * Renderiza exactamente 4 ítems (Inicio, Partidos, Stats, Perfil) derivados de Figma.
 */
export function BottomNavigation({ activeTab, onChange }: BottomNavigationProps) {
  return (
    <View style={styles.container}>
      {TABS_CONFIG.map((item) => (
        <BottomNavigationItem
          key={item.tab}
          tab={item.tab}
          label={item.label}
          iconName={item.iconName}
          active={item.tab === activeTab}
          onPress={() => onChange?.(item.tab)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    height: 64,
    backgroundColor: theme.colors.bg.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.subtle,
    paddingHorizontal: theme.spacing[2],
  },
});

export default BottomNavigation;
