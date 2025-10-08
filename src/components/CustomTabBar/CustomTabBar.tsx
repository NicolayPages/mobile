import React, { FC } from 'react';
import { Pressable, View } from 'react-native';

import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';

import { menuIcons } from 'constants/menuIcons';
import { unVisibleTabs } from 'constants/unVisibleTabs';

import { RouteName } from 'types/navigation/RootTabParamList';

import { StyledText } from 'ui/components';
import { baseTheme } from 'ui/theme';

import { styles } from './styles';

export const CustomTabBar: FC<BottomTabBarProps> = ({ state, navigation }) => {
  return (
    <View style={styles.wrapper}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const routeName = route.name as RouteName;
        const color = isFocused
          ? baseTheme.colors.brands
          : baseTheme.colors.solid;

        if (unVisibleTabs.includes(routeName)) {
          return null;
        }

        const Icon = menuIcons[routeName];

        return (
          <Pressable
            key={routeName}
            style={styles.tab}
            onPress={() => {
              navigation.navigate(routeName);
            }}
          >
            <Icon color={color} />
            <StyledText style={{ color }} variant="label">
              {routeName}
            </StyledText>
          </Pressable>
        );
      })}
    </View>
  );
};
