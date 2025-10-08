import React from 'react';

import { createStackNavigator } from '@react-navigation/stack';

import { Main } from './screens/Main';
import { HistoryStackParamList } from './types';

const Stack = createStackNavigator<HistoryStackParamList>();

export const HistoryStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main" component={Main} />
    </Stack.Navigator>
  );
};
