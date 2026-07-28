import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { ScreenShowcaseScreen } from '../screens/ScreenShowcaseScreen';
import { PlayerNavigator } from './PlayerNavigator';
import { CoachNavigator } from './CoachNavigator';
import { VenueNavigator } from './VenueNavigator';
import { OrgNavigator } from './OrgNavigator';
import { GuestNavigator } from './GuestNavigator';
import { useAuth } from '../data/AuthContext';
import { theme } from '../theme/theme';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator = () => {
  const { user, role } = useAuth();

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
        {!user && role !== 'guest' ? (
          <Stack.Screen name="Showcase" component={ScreenShowcaseScreen} />
        ) : (
          <>
            {role === 'player' && <Stack.Screen name="PlayerMain" component={PlayerNavigator} />}
            {role === 'coach' && <Stack.Screen name="CoachMain" component={CoachNavigator} />}
            {role === 'venue' && <Stack.Screen name="VenueMain" component={VenueNavigator} />}
            {role === 'organization' && <Stack.Screen name="OrgMain" component={OrgNavigator} />}
            {role === 'guest' && <Stack.Screen name="GuestMain" component={GuestNavigator} />}
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
