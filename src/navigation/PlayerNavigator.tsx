import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { PlayerTabParamList } from './types';
import { PlayerHomeScreen } from '../screens/player/PlayerHomeScreen';
import { PlayerProfileScreen } from '../screens/player/PlayerProfileScreen';
import { theme } from '../theme/theme';

const Tab = createBottomTabNavigator<PlayerTabParamList>();

export const PlayerNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.colors.bg.surface,
          borderTopColor: theme.colors.border.subtle,
          height: 60,
        },
        tabBarActiveTintColor: theme.colors.brand.primary,
        tabBarInactiveTintColor: theme.colors.text.muted,
      }}
    >
      <Tab.Screen name="Home" component={PlayerHomeScreen} options={{ tabBarLabel: 'Inicio' }} />
      <Tab.Screen name="Profile" component={PlayerProfileScreen} options={{ tabBarLabel: 'Ficha FUT' }} />
    </Tab.Navigator>
  );
};
