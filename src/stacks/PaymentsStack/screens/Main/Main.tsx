import { StackNavigationProp } from '@react-navigation/stack';
import React, { FC } from 'react';
import { View } from 'react-native';
import { StyledText } from '../../../../ui/components';
import { mixins } from '../../../../ui/theme/mixins';
import { PaymentsStackParamList } from '../../types';

interface Props {
  navigation: StackNavigationProp<PaymentsStackParamList, 'Main'>;
}

export const Main: FC<Props> = () => {
  return (
    <View style={[mixins.page, mixins.center]}>
      <StyledText variant="h2">Payments</StyledText>
    </View>
  );
};
