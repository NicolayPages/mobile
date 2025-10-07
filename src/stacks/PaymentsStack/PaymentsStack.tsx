import React from 'react';

import { createStackNavigator } from '@react-navigation/stack';
import { PaymentsStackParamList } from './types';
import { Main } from './screens/Main';

const Stack = createStackNavigator<PaymentsStackParamList>();

export const PaymentsStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main" component={Main} />
    </Stack.Navigator>
  );
};
