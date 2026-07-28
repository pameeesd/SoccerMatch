import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '@/components/ui';
import { tabBarOptions } from '@/navigation/tabBarOptions';

/**
 * Shell ENTRENADOR (grupo propio, separado de Jugador para mantener su flujo
 * ordenado — decisión con Pamela). Tabs: Home, Partidos, Plantel, Stats, Perfil.
 * Reutiliza features de src/features/ (p. ej. matches con su propio basePath).
 * `name` = segmento (inglés); `title` = etiqueta visible (es).
 */
export default function CoachLayout() {
  const insets = useSafeAreaInsets();
  return (
    <Tabs screenOptions={tabBarOptions(insets)}>
      <Tabs.Screen name="home" options={{ title: 'Home', tabBarIcon: ({ color }: { color: string }) => <Icon name="home" color={color} /> }} />
      <Tabs.Screen name="matches" options={{ title: 'Partidos', tabBarIcon: ({ color }: { color: string }) => <Icon name="football" color={color} /> }} />
      <Tabs.Screen name="squad" options={{ title: 'Plantel', tabBarIcon: ({ color }: { color: string }) => <Icon name="clipboard" color={color} /> }} />
      <Tabs.Screen name="stats" options={{ title: 'Stats', tabBarIcon: ({ color }: { color: string }) => <Icon name="stats-chart" color={color} /> }} />
      <Tabs.Screen name="profile" options={{ title: 'Perfil', tabBarIcon: ({ color }: { color: string }) => <Icon name="person" color={color} /> }} />
    </Tabs>
  );
}
