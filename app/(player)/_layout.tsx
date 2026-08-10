import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Tabs } from 'expo-router';
import { tabBarOptions } from '@/navigation/tabBarOptions';

/**
 * Shell JUGADOR.
 * -------------------------------------------------------------------------
 * Oculta la barra nativa de Expo Router (`display: 'none'`) para dar control
 * total al componente de navegación del Design System (`BottomNavigation`).
 */
export default function PlayerLayout() {
  const insets = useSafeAreaInsets();
  const options = tabBarOptions(insets);

  return (
    <Tabs
      screenOptions={{
        ...options,
        tabBarStyle: { display: 'none' },
        sceneStyle: { backgroundColor: 'transparent' },
      }}
    >
      <Tabs.Screen name="home" options={{ title: 'Inicio' }} />
      <Tabs.Screen name="matches" options={{ title: 'Partidos' }} />
      <Tabs.Screen name="stats" options={{ title: 'Stats' }} />
      <Tabs.Screen name="profile" options={{ title: 'Perfil' }} />
    </Tabs>
  );
}
