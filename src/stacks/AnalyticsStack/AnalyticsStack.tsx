import React from 'react';

import { createStackNavigator } from '@react-navigation/stack';

import { Main } from './screens/Main';
import { AnalyticsStackParamList } from './types';

const Stack = createStackNavigator<AnalyticsStackParamList>();

export const AnalyticsStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main" component={Main} />
    </Stack.Navigator>
  );
};
