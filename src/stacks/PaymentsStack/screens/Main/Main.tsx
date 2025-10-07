import { StackNavigationProp } from '@react-navigation/stack';
import React, { FC } from 'react';
import { Text, View } from 'react-native';
import { PaymentsStackParamList } from '../../types';
import { styles } from './styles';

interface Props {
  navigation: StackNavigationProp<PaymentsStackParamList, 'Main'>;
}

export const Main: FC<Props> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Payments</Text>
    </View>
  );
};
