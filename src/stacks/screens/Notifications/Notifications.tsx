import React, { FC, useState } from 'react';
import { View } from 'react-native';

import { StackNavigationProp } from '@react-navigation/stack';

import { Header } from 'components/Header';

import { RootTabParamList } from 'types/navigation';

import { Tabs } from 'ui/components';

import { styles } from './styles';

interface Props {
  navigation: StackNavigationProp<RootTabParamList, 'Notifications'>;
}

const tabsData = [
  { id: 1, name: 'All' },
  { id: 2, name: 'Payments' },
  { id: 3, name: 'System' },
  { id: 4, name: 'Delivery' },
  { id: 5, name: 'Travel' },
];

export const Notifications: FC<Props> = () => {
  const [tabId, setTabId] = useState<number>(tabsData[0].id);

  const onSelectTab = (id: number) => {
    setTabId(id);
  };

  return (
    <>
      <Header title="Notifications" />
      <View style={styles.wrapper}>
        <View style={styles.tabs}>
          <Tabs data={tabsData} activeTabId={tabId} onPress={onSelectTab} />
        </View>
        <View style={styles.notifications}></View>
      </View>
    </>
  );
};
