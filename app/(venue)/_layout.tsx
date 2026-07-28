import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '@/components/ui';
import { tabBarOptions } from '@/navigation/tabBarOptions';

/** Shell SEDE (B2B). Tabs: Dashboard, Agenda, Canchas, Reportes, Configuración.
 *  `name` = segmento (inglés); `title` = etiqueta visible (es). */
export default function VenueLayout() {
  const insets = useSafeAreaInsets();
  return (
    <Tabs screenOptions={tabBarOptions(insets)}>
      <Tabs.Screen name="dashboard" options={{ title: 'Inicio', tabBarIcon: ({ color }: { color: string }) => <Icon name="grid" color={color} /> }} />
      <Tabs.Screen name="schedule" options={{ title: 'Agenda', tabBarIcon: ({ color }: { color: string }) => <Icon name="calendar" color={color} /> }} />
      <Tabs.Screen name="fields" options={{ title: 'Canchas', tabBarIcon: ({ color }: { color: string }) => <Icon name="football" color={color} /> }} />
      <Tabs.Screen name="reports" options={{ title: 'Reportes', tabBarIcon: ({ color }: { color: string }) => <Icon name="bar-chart" color={color} /> }} />
      <Tabs.Screen name="settings" options={{ title: 'Ajustes', tabBarIcon: ({ color }: { color: string }) => <Icon name="settings" color={color} /> }} />
    </Tabs>
  );
}
