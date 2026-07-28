import { withLayoutContext } from 'expo-router';
import {
  createMaterialTopTabNavigator,
  type MaterialTopTabNavigationOptions,
  type MaterialTopTabNavigationEventMap,
} from '@react-navigation/material-top-tabs';
import type { ParamListBase, TabNavigationState } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '@/theme';

/**
 * Detalle de Torneo — sub-pestañas (top-tabs) dentro del tab "Torneos".
 * Es el patrón idiomático para sub-navegación: la navbar inferior se queda
 * fija y estas pestañas viven ARRIBA del contenido. Todas comparten el [id]
 * del torneo (vía useLocalSearchParams en cada screen).
 *
 * Agrupa aquí los módulos por-torneo: Tabla, Fixtures, Partidos, Equipos.
 */
const { Navigator } = createMaterialTopTabNavigator();
const MaterialTopTabs = withLayoutContext<
  MaterialTopTabNavigationOptions,
  typeof Navigator,
  TabNavigationState<ParamListBase>,
  MaterialTopTabNavigationEventMap
>(Navigator);

export default function TournamentDetailLayout() {
  const insets = useSafeAreaInsets();
  return (
    <MaterialTopTabs
      style={{ paddingTop: insets.top }}
      screenOptions={{
        tabBarStyle: { backgroundColor: theme.colors.bg.surface },
        tabBarActiveTintColor: theme.colors.brand.primary,
        tabBarInactiveTintColor: theme.colors.text.muted,
        tabBarIndicatorStyle: { backgroundColor: theme.colors.brand.primary, height: 2 },
        tabBarLabelStyle: { fontFamily: theme.fonts.semibold, fontSize: 13, textTransform: 'none' },
        tabBarScrollEnabled: false,
      }}
    >
      <MaterialTopTabs.Screen name="index" options={{ title: 'Tabla' }} />
      <MaterialTopTabs.Screen name="fixtures" options={{ title: 'Fixtures' }} />
      <MaterialTopTabs.Screen name="matches" options={{ title: 'Partidos' }} />
      <MaterialTopTabs.Screen name="teams" options={{ title: 'Equipos' }} />
    </MaterialTopTabs>
  );
}
