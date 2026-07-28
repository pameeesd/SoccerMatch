import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '@/components/ui';
import { tabBarOptions } from '@/navigation/tabBarOptions';

/**
 * Shell ORGANIZACIÓN (B2B). Navbar de 4 tabs (decisión con Pamela). Los 8
 * módulos del inventario se agrupan dentro de estas 4:
 *   Inicio  ← Dashboard
 *   Torneos ← hub; adentro (top-tabs por torneo): Tabla, Fixtures, Partidos, Equipos
 *   Stats   ← rankings / stats oficiales (vista global, cruza torneos)
 *   Perfil  ← perfil de la org + Configuración + Sedes vinculadas
 *
 * `name` = segmento de carpeta (inglés); `title` = etiqueta visible (es).
 */
export default function OrganizationLayout() {
  const insets = useSafeAreaInsets();
  return (
    <Tabs screenOptions={tabBarOptions(insets)}>
      <Tabs.Screen name="dashboard" options={{ title: 'Inicio', tabBarIcon: ({ color }: { color: string }) => <Icon name="grid" color={color} /> }} />
      <Tabs.Screen name="tournaments" options={{ title: 'Torneos', tabBarIcon: ({ color }: { color: string }) => <Icon name="trophy" color={color} /> }} />
      <Tabs.Screen name="stats" options={{ title: 'Stats', tabBarIcon: ({ color }: { color: string }) => <Icon name="stats-chart" color={color} /> }} />
      <Tabs.Screen name="profile" options={{ title: 'Perfil', tabBarIcon: ({ color }: { color: string }) => <Icon name="business" color={color} /> }} />
    </Tabs>
  );
}
