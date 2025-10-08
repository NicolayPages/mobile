import React from 'react';

import { createStackNavigator } from '@react-navigation/stack';

import { HomeStackHeader } from 'components/HomeStackHeader';

import { Main } from './screens/Main';
import { HomeStackParamList } from './types';

const Stack = createStackNavigator<HomeStackParamList>();

export const HomeStack = () => {
  return (
    <>
      <HomeStackHeader />
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Main" component={Main} />
      </Stack.Navigator>
    </>
  );
};
