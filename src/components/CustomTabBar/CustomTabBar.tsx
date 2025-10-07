import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import React, { FC } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { RouteName } from '../../types/navigation/RootTabParamList';
import { styles } from './styles';

const VISIBLE_TABS = ['Home', 'Payments', 'History', 'Analytics', 'Chats'];

export const CustomTabBar: FC<BottomTabBarProps> = ({ state, navigation }) => {
  return (
    <View style={styles.container}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const routeName = route.name as RouteName;

        if (!VISIBLE_TABS.includes(routeName)) {
          return null;
        }

        return (
          <TouchableOpacity
            key={routeName}
            style={styles.tab}
            onPress={() => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });

              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(routeName);
              }
            }}
          >
            <Text
              style={[styles.label, { color: isFocused ? '#FF6F00' : 'gray' }]}
            >
              {routeName}
            </Text>
            {isFocused && <View style={styles.activeIndicator} />}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};
