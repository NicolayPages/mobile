import React, { FC } from 'react';
import { View } from 'react-native';

import { StackNavigationProp } from '@react-navigation/stack';

import { Card } from 'components/Card';

import { ICard } from 'types/model';

import { Button, StyledText } from 'ui/components';
import { Delivery, Gift, Plus, Support, Travel } from 'ui/icons';
import { mixins } from 'ui/theme/mixins';

import { HomeStackParamList } from '../../types';
import { styles } from './styles';
import { Expense } from 'components/Expense';

interface Props {
  navigation: StackNavigationProp<HomeStackParamList, 'Main'>;
}

const infoData = [
  { id: 1, title: 'Travel', icon: Travel },
  { id: 2, title: 'Delivery', icon: Delivery },
  { id: 3, title: 'Bonuses', icon: Gift },
  { id: 4, title: 'Support', icon: Support },
];

const cardsInfo: ICard[] = [
  { id: 1.1, type: 'debit', num: '•• 4385', sum: 4098.12 },
  { id: 1.2, type: 'virtual', num: '•• 9081', sum: 14.71 },
];

export const Main: FC<Props> = () => {
  return (
    <View style={[mixins.page, styles.wrapper]}>
      <View style={styles.info}>
        {infoData.map(({ id, title, icon: Icon }) => {
          return (
            <Button style={styles.infoItem} key={id}>
              <Icon />
              <StyledText variant="link"> {title}</StyledText>
            </Button>
          );
        })}
      </View>
      <View style={styles.cards}>
        {cardsInfo.map(({ id, type, num, sum }) => (
          <Card key={id} type={type} num={num} sum={sum} />
        ))}
        <Button width={40} height={98} style={styles.button}>
          <Plus />
        </Button>
      </View>
      <View style={styles.expenses}>
        <Expense />
        <View style={styles.history}>
          <View style={styles.historyItem}>
            <StyledText variant="h3">Today</StyledText>
          </View>
        </View>
      </View>
    </View>
  );
};
