import React, { FC, useState } from 'react';
import { ScrollView, View } from 'react-native';

import { StackNavigationProp } from '@react-navigation/stack';

import { Header } from 'components/Header';

import { RootTabParamList } from 'types/navigation';

import { StyledText, Tabs } from 'ui/components';

import { styles } from './styles';
import { Notification } from 'components/Notification';
import { INotification, INotificationData } from 'types/model';
import { images } from 'ui/images';
import { Shield, Transfer, Travel } from 'ui/icons';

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

const notificationsData: INotificationData[] = [
  {
    date: 'Today, 17 June',
    notifications: [
      {
        id: 1,
        title: 'Received from Anna',
        sum: 110,
        card: 'Debit •• 4385',
        cardSum: 4098.12,
        info: '17 June 2025, 17:49 · Payments',
        isNew: true,
        image: images.woman,
      },
    ],
  },
  {
    date: 'YESTERDay, 16 JunE',
    notifications: [
      {
        id: 2,
        title: 'See our limited offer!',
        description:
          'Would you like to visit new countries? Maybe it’s your time!',
        info: '16 June 2025, 23:08 · Travel',
        icon: Travel,
      },
      {
        id: 3,
        title: 'Sent to •• 2041',
        sum: -14.62,
        card: 'Debit •• 4385',
        cardSum: 3987.5,
        info: '16 June 2025, 06:18· Payments',
        icon: Transfer,
      },
    ],
  },
  {
    date: '24 MARCH, 2025',
    notifications: [
      {
        id: 4,
        title: 'New login into account',
        description:
          'You have logged in from a new location: iOS 26.0.1 · 109.255.84.7 · Spain',
        info: '24 March 2025, 15:44 · Security',
        icon: Shield,
      },
    ],
  },
];

export const Notifications: FC<Props> = () => {
  const [tabId, setTabId] = useState<number>(tabsData[0].id);

  const onSelectTab = (id: number) => {
    setTabId(id);
  };

  return (
    <>
      <Header title="Notifications" />
      <ScrollView>
        <View style={styles.wrapper}>
          <View style={styles.tabs}>
            <Tabs data={tabsData} activeTabId={tabId} onPress={onSelectTab} />
          </View>
          <View style={styles.notifications}>
            {notificationsData.map(({ date, notifications }) => (
              <View key={date} style={styles.notificationContainer}>
                <StyledText variant="h4">{date}</StyledText>
                <View style={styles.notificationsList}>
                  {notifications.map(item => (
                    <Notification key={item.id} data={item} />
                  ))}
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </>
  );
};
