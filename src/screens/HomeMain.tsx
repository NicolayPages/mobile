import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { HomeStackParamList } from '../../App';
import { NativeStackNavigationProp } from 'react-native-screens/lib/typescript/native-stack/types';

type Props = {
  navigation: NativeStackNavigationProp<HomeStackParamList, 'HomeMain'>;
};

export default function HomeMainScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Main</Text>
      <Button
        title="Go to Details"
        onPress={() => navigation.navigate('HomeDetails')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24 },
});