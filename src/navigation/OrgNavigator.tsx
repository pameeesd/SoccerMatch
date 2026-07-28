import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { OrgHomeScreen } from '../screens/org/OrgHomeScreen';

const Stack = createNativeStackNavigator();

export const OrgNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="OrgHome" component={OrgHomeScreen} />
  </Stack.Navigator>
);
