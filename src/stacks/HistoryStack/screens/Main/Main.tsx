import { StackNavigationProp } from '@react-navigation/stack';
import React, { FC } from 'react';
import { View } from 'react-native';
import { StyledText } from '../../../../ui/components';
import { mixins } from '../../../../ui/theme/mixins';
import { HistoryStackParamList } from '../../types';

interface Props {
  navigation: StackNavigationProp<HistoryStackParamList, 'Main'>;
}

export const Main: FC<Props> = () => {
  return (
    <View style={[mixins.page, mixins.center]}>
      <StyledText variant="h2">History</StyledText>
    </View>
  );
};
