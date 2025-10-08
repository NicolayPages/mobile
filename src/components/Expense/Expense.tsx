import { FC } from 'react';
import { View } from 'react-native';

import { ProgressBar, StyledText } from 'ui/components';
import { baseTheme } from 'ui/theme';

import { formatNumber } from 'utils/formatNumber';

import { styles } from './styles';

interface Props {}

const { orange, brands, sun, cream } = baseTheme.colors;

const data = [
  { type: 'one', count: 15, color: orange },
  { type: 'two', count: 10, color: brands },
  { type: 'three', count: 10, color: sun },
  { type: 'four', count: 8, color: cream },
];

export const Expense: FC<Props> = ({}) => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.info}>
        <View style={styles.textContainer}>
          <StyledText variant="h1">Expenses in</StyledText>
          <StyledText variant="h1" style={styles.month}>
            June
          </StyledText>
        </View>
        <StyledText variant="info">${formatNumber(5091)}</StyledText>
      </View>
      <ProgressBar segments={data} height={8} borderRadius={4} />
    </View>
  );
};
