import { StackNavigationProp } from '@react-navigation/stack';
import React, { FC } from 'react';
import { View } from 'react-native';
import { RootTabParamList } from '../../../types/navigation';
import { StyledText } from '../../../ui/components';
import { mixins } from '../../../ui/theme/mixins';
import { styles } from './styles';
import { Header } from '../../../components/Header';

interface Props {
  navigation: StackNavigationProp<RootTabParamList, 'Notifications'>;
}

export const Notifications: FC<Props> = () => {
  return (
    <>
      <Header title='Notifications'/>
      <View style={[mixins.page, styles.wrapper]}>
        <StyledText>Notifications</StyledText>
      </View>
    </>
  );
};
