import { Stack } from 'expo-router';

// Stack del tab Perfil: propio -> [id] / futcard.
export default function NestedStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: 'transparent' },
      }}
    />
  );
}
