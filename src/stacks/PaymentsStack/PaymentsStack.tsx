import React from 'react';

import { createStackNavigator } from '@react-navigation/stack';

import { Main } from './screens/Main';
import { PaymentsStackParamList } from './types';

const Stack = createStackNavigator<PaymentsStackParamList>();

export const PaymentsStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main" component={Main} />
    </Stack.Navigator>
  );
};
