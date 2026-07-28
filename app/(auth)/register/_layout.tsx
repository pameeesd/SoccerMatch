import { Stack } from 'expo-router';

// Stack de registro (jugador / sede / organizacion).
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
