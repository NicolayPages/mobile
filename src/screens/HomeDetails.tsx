import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { HomeStackParamList } from '../../App';
import type { StackNavigationProp } from '@react-navigation/stack';

type Props = {
  navigation: StackNavigationProp<HomeStackParamList, 'HomeDetails'>;
};

export default function HomeDetailsScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Details</Text>
      <Button
        title="Go Back"
        onPress={() => navigation.goBack()}
      />
      <Button
        title="Go to Notifications"
        onPress={() => navigation.navigate('Notifications' as any)} // ← см. примечание ниже
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24 },
});