import React, { FC } from 'react';

import { View } from 'react-native';
import { styles } from './styles';
import { StyledText } from '../StyledText';
import { Button } from '../Button';
import { baseTheme } from 'ui/theme';
import { ITab } from 'types/model';

interface Props {
  data: ITab[];
  activeTabId: number;
  onPress: (id: number) => void;
}

const activeColor = baseTheme.colors.brands;

export const Tabs: FC<Props> = ({ data = [], activeTabId, onPress }) => {
  return (
    <View style={styles.wrapper}>
      {data.map(({ id, name }) => {
        const active = id === activeTabId;
        const selectTab = () => {
          onPress(id);
        };
        return (
          <Button
            height={baseTheme.size.medium}
            key={id}
            onPress={selectTab}
            style={[styles.tab, active && { borderColor: activeColor }]}
          >
            <StyledText
              numberOfLines={1}
              style={active && { color: activeColor }}
            >
              {name}
            </StyledText>
          </Button>
        );
      })}
    </View>
  );
};
