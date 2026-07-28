import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { SplashScreen } from '../screens/SplashScreen';
import { AuthNavigator } from './AuthNavigator';
import { PlayerNavigator } from './PlayerNavigator';
import { CoachNavigator } from './CoachNavigator';
import { VenueNavigator } from './VenueNavigator';
import { OrgNavigator } from './OrgNavigator';
import { GuestNavigator } from './GuestNavigator';
import { useAuth } from '../data/AuthContext';
import { theme } from '../theme/theme';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator = () => {
  const { role, isAuthenticated } = useAuth();

  const getMainScreen = () => {
    if (!isAuthenticated && role === 'guest') return <Stack.Screen name="GuestMain" component={GuestNavigator} />;
    switch (role) {
      case 'player': return <Stack.Screen name="PlayerMain" component={PlayerNavigator} />;
      case 'coach': return <Stack.Screen name="CoachMain" component={CoachNavigator} />;
      case 'venue': return <Stack.Screen name="VenueMain" component={VenueNavigator} />;
      case 'organization': return <Stack.Screen name="OrgMain" component={OrgNavigator} />;
      default: return <Stack.Screen name="GuestMain" component={GuestNavigator} />;
    }
  };

  return (
    <NavigationContainer
      theme={{
        dark: true,
        colors: {
          primary: theme.colors.brand.primary,
          background: theme.colors.bg.canvas,
          card: theme.colors.bg.surface,
          text: theme.colors.text.primary,
          border: theme.colors.border.default,
          notification: theme.colors.brand.primary,
        },
      }}
    >
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Auth" component={AuthNavigator} />
        {getMainScreen()}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
