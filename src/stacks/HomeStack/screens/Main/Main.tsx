import React, { FC } from 'react';
import { ScrollView, View } from 'react-native';

import { StackNavigationProp } from '@react-navigation/stack';

import { Card } from 'components/Card';
import { Expense } from 'components/Expense';
import { Transaction } from 'components/Transaction';

import { Button, StyledText } from 'ui/components';
import { Plus } from 'ui/icons';
import { baseTheme } from 'ui/theme';
import { mixins } from 'ui/theme/mixins';

import { HomeStackParamList } from '../../types';
import { cardsInfo, infoData, transactionsData } from './data';
import { styles } from './styles';

interface Props {
  navigation: StackNavigationProp<HomeStackParamList, 'Main'>;
}

export const Main: FC<Props> = () => {
  return (
    <ScrollView>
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
          <Button
            width={baseTheme.size.medium}
            height={baseTheme.size.giant}
            style={styles.button}
          >
            <Plus />
          </Button>
        </View>
        <View style={styles.expenses}>
          <Expense />
          <View style={styles.history}>
            {transactionsData.map(({ date, transactions }) => (
              <View key={date} style={styles.historyItem}>
                <StyledText variant="h3">{date}</StyledText>
                <View style={styles.list}>
                  {transactions.map(item => (
                    <Transaction key={item.datetime} data={item} />
                  ))}
                </View>
              </View>
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
};
