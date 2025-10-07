import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

import { RootStackParamList } from '../types/navigation/RootStackParamList';
import { NativeStackNavigationProp } from 'react-native-screens/lib/typescript/native-stack/types';

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

export default function AnalyticsScreen({ navigation }: HomeScreenProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>
      <Button
        title="Go to Notifications"
        onPress={() => navigation.navigate('Notifications')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24 },
});