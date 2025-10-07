import React from 'react';

import { createStackNavigator } from '@react-navigation/stack';
import { HistoryStackParamList } from './types';
import { Main } from './screens/Main';

const Stack = createStackNavigator<HistoryStackParamList>();

export const HistoryStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main" component={Main} />
    </Stack.Navigator>
  );
};
