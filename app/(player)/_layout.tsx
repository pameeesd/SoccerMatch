import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { tabBarOptions, TAB_ICON } from '@/navigation/tabBarOptions';

/**
 * Shell JUGADOR.
 * -------------------------------------------------------------------------
 * Tabs del jugador: Inicio, Partidos, Estadísticas, Perfil.
 * El Entrenador es un grupo propio — app/(coach)/ — para mantener separado su
 * flujo (decisión tomada con Pamela). Comparten features de src/features/.
 *
 * Nota: `name` = segmento de carpeta (inglés); `title` = etiqueta visible (es).
 */
export default function PlayerLayout() {
  const insets = useSafeAreaInsets();
  return (
    <Tabs screenOptions={tabBarOptions(insets)}>
      <Tabs.Screen name="home" options={{ title: 'Inicio', tabBarIcon: ({ color }: { color: string }) => <Ionicons name={TAB_ICON.home} size={24} color={color} /> }} />
      <Tabs.Screen name="matches" options={{ title: 'Partidos', tabBarIcon: ({ color }: { color: string }) => <Ionicons name={TAB_ICON.matches} size={24} color={color} /> }} />
      <Tabs.Screen name="stats" options={{ title: 'Stats', tabBarIcon: ({ color }: { color: string }) => <Ionicons name={TAB_ICON.stats} size={24} color={color} /> }} />
      <Tabs.Screen name="profile" options={{ title: 'Perfil', tabBarIcon: ({ color }: { color: string }) => <Ionicons name={TAB_ICON.profile} size={24} color={color} /> }} />
    </Tabs>
  );
}
