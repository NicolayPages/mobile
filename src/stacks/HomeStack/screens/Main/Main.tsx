import { StackNavigationProp } from '@react-navigation/stack';
import React, { FC } from 'react';
import { Text, View } from 'react-native';
import { HomeStackParamList } from '../../types';
import { styles } from './styles';
import { mixins } from '../../../../ui/theme/mixins';
import { StyledText } from '../../../../ui/components';
import { Gift } from '../../../../ui/icons';

interface Props {
  navigation: StackNavigationProp<HomeStackParamList, 'Main'>;
}

export const Main: FC<Props> = () => {
  return (
    <View style={[mixins.page, styles.wrapper]}>
      <StyledText variant="h2">Home</StyledText>
      <Gift />
    </View>
  );
};
