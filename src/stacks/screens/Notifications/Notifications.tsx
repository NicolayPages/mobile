import { StackNavigationProp } from '@react-navigation/stack';
import React, { FC } from 'react';
import { Button, Text, View } from 'react-native';
import { RootTabParamList } from '../../../types/navigation';
import { styles } from './styles';

interface Props {
  navigation: StackNavigationProp<RootTabParamList, 'Notifications'>;
}

export const Notifications: FC<Props> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Notifications</Text>
      <Text>Панель всегда здесь!</Text>
      <Button title="Go to Home" onPress={() => navigation.navigate('Home')} />
    </View>
  );
};
