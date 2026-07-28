import { Stack } from 'expo-router';

// Stack del tab Perfil (coach): propio -> [id] (perfil de jugador del plantel).
export default function NestedStackLayout() {
  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: 'transparent' } }} />;
}
