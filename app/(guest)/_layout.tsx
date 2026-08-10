import React from 'react';
import { Tabs } from 'expo-router';

/**
 * _layout — Grupo de rutas del modo Invitado / Explorador (app/(guest)/).
 * Oculta la barra de pestañas nativa de Expo Router para usar la navegâción BottomNavigation del DS.
 */
export default function GuestLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { display: 'none' },
        sceneStyle: { backgroundColor: 'transparent' },
      }}
    >
      <Tabs.Screen name="home" />
      <Tabs.Screen name="matches" />
      <Tabs.Screen name="stats" />
      <Tabs.Screen name="profile" />
      <Tabs.Screen name="settings" />
    </Tabs>
  );
}
