import React from 'react';

import { createStackNavigator } from '@react-navigation/stack';

import { Main } from './screens/Main';
import { ChatsStackParamList } from './types';

const Stack = createStackNavigator<ChatsStackParamList>();

export const ChatsStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main" component={Main} />
    </Stack.Navigator>
  );
};
