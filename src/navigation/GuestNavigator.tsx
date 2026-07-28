import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GuestHomeScreen } from '../screens/guest/GuestHomeScreen';

const Stack = createNativeStackNavigator();

export const GuestNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="GuestHome" component={GuestHomeScreen} />
  </Stack.Navigator>
);
