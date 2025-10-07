import { StackNavigationProp } from '@react-navigation/stack';
import React, { FC } from 'react';
import { View } from 'react-native';
import { RootTabParamList } from '../../../types/navigation';
import { StyledText } from '../../../ui/components';
import { mixins } from '../../../ui/theme/mixins';
import { styles } from './styles';

interface Props {
  navigation: StackNavigationProp<RootTabParamList, 'Notifications'>;
}

export const Notifications: FC<Props> = () => {
  return (
    <View style={[mixins.page, styles.wrapper]}>
      <StyledText>Notifications</StyledText>
    </View>
  );
};
