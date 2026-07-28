import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { VenueHomeScreen } from '../screens/venue/VenueHomeScreen';

const Stack = createNativeStackNavigator();

export const VenueNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="VenueHome" component={VenueHomeScreen} />
  </Stack.Navigator>
);
