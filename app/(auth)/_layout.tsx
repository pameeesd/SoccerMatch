import { Stack } from 'expo-router';

/** Shell INVITADO / Auth: splash, selección de tipo de cuenta, login, registro. Sin tabs. */
export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: 'transparent' },
      }}
    />
  );
}
