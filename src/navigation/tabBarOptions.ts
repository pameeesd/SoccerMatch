import type { EdgeInsets } from 'react-native-safe-area-context';
import { theme } from '@/theme';

export function tabBarOptions(insets: EdgeInsets) {
  return {
    headerShown: false,
    tabBarActiveTintColor: theme.colors.brand.primary,
    tabBarInactiveTintColor: theme.colors.text.muted,
    tabBarLabelStyle: { fontFamily: theme.fonts.medium, fontSize: 10 },
    tabBarStyle: {
      backgroundColor: theme.colors.bg.surface,
      borderTopWidth: 0,
      height: 64 + insets.bottom,
      paddingTop: 10,
      paddingBottom: insets.bottom,
    },
  } as const;
}

export const TAB_ICON = {
  home: 'home-outline',
  matches: 'football-outline',
  stats: 'stats-chart-outline',
  profile: 'person-outline',
} as const;
