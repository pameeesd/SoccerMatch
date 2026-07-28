import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CoachHomeScreen } from '../screens/coach/CoachHomeScreen';

const Stack = createNativeStackNavigator();

export const CoachNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="CoachHome" component={CoachHomeScreen} />
  </Stack.Navigator>
);
