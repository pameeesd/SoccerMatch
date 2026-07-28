import { Stack } from 'expo-router';

// Stack del tab Partidos: lista -> detalle / crear.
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
