import { Stack } from 'expo-router';

// Stack del tab Perfil (org): perfil -> Configuración / Sedes vinculadas.
export default function NestedStackLayout() {
  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: 'transparent' } }} />;
}
