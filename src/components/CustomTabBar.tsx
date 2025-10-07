import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { RouteName } from '../types/navigation/RootStackParamList';

const VISIBLE_TABS = ['Home', 'Payments', 'History', 'Analytics', 'Chats'];

export default function CustomTabBar({ state, navigation }: BottomTabBarProps) {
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
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#000',
    height: 60,
    borderTopWidth: 0,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 0,
    width: 30,
    height: 3,
    backgroundColor: '#FF6F00',
    borderRadius: 2,
  },
});
