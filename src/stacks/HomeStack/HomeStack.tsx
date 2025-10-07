import React from 'react';

import { createStackNavigator } from '@react-navigation/stack';
import { HomeStackParamList } from './types';
import { Main } from './screens/Main';
import { HomeStackHeader } from '../../components/HomeStackHeader';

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
