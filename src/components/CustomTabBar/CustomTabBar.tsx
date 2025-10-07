import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import React, { FC } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { unVisibleTabs } from '../../constants/unVisibleTabs';
import { RouteName } from '../../types/navigation/RootTabParamList';
import { styles } from './styles';

export const CustomTabBar: FC<BottomTabBarProps> = ({ state, navigation }) => {
  return (
    <View style={styles.container}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const routeName = route.name as RouteName;

        if (unVisibleTabs.includes(routeName)) {
          return null;
        }

        return (
          <TouchableOpacity
            key={routeName}
            style={styles.tab}
            onPress={() => {
              navigation.navigate(routeName);
            }}
          >
            <Text
              style={[styles.label, { color: isFocused ? '#FF6F00' : 'gray' }]}
            >
              {routeName}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};
