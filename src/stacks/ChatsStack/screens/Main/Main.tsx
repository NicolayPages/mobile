import { StackNavigationProp } from '@react-navigation/stack';
import React, { FC } from 'react';
import { Text, View } from 'react-native';

import { styles } from './styles';
import { ChatsStackParamList } from '../../types';

interface Props {
  navigation: StackNavigationProp<ChatsStackParamList, 'Main'>;
}

export const Main: FC<Props> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Analytics Main</Text>
    </View>
  );
};
