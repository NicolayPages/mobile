import { StackNavigationProp } from '@react-navigation/stack';
import React, { FC } from 'react';
import { Pressable, Text, View } from 'react-native';
import { HomeStackParamList } from '../../types';
import { styles } from './styles';
import { mixins } from '../../../../ui/theme/mixins';
import { StyledText } from '../../../../ui/components';
import { Delivery, Gift, Support, Travel } from '../../../../ui/icons';
import { Card } from '../../../../components/Card';
import { cardType } from '../../../../constants/cardType';
import { ICard } from '../../../../types/model';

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
            <Pressable style={styles.infoItem} key={id}>
              <Icon />
              <StyledText variant="link"> {title}</StyledText>
            </Pressable>
          );
        })}
      </View>
      <View style={styles.cards}>
        {cardsInfo.map(({ id, type, num, sum }) => (
          <Card key={id} type={type} num={num} sum={sum} />
        ))}
      </View>
    </View>
  );
};
