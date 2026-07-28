import { Stack } from 'expo-router';

/**
 * Layout del grupo de rutas públicas (Welcome, etc.).
 * Define un Stack sin cabeceras nativas.
 */
export default function PublicLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: 'transparent' },
      }}
    />
  );
}
