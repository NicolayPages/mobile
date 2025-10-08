import React, { FC, useState } from 'react';
import { ScrollView, View } from 'react-native';

import { StackNavigationProp } from '@react-navigation/stack';

import { Header } from 'components/Header';

import { RootTabParamList } from 'types/navigation';

import { StyledText, Tabs } from 'ui/components';

import { Notification } from 'components/Notification';
import { notificationTypes } from 'constants/notificationTypes';
import { TNotificationType } from 'types/model';
import { styles } from './styles';
import { notificationsData, tabsData } from './data';

interface Props {
  navigation: StackNavigationProp<RootTabParamList, 'Notifications'>;
}

export const Notifications: FC<Props> = () => {
  const [tabId, setTabId] = useState<TNotificationType>(notificationTypes.all);

  const onSelectTab = (id: string) => {
    setTabId(id as TNotificationType);
  };

  const isAll = tabId === notificationTypes.all;

  return (
    <>
      <Header title="Notifications" />
      <View style={styles.wrapper}>
        <ScrollView>
          <View style={styles.container}>
            <View style={styles.tabs}>
              <Tabs data={tabsData} activeTabId={tabId} onPress={onSelectTab} />
            </View>
            <View style={styles.notifications}>
              {notificationsData
                .filter(({ notifications }) =>
                  isAll ? true : notifications.some(el => el.type === tabId),
                )
                .map(({ date, notifications }) => (
                  <View key={date} style={styles.notificationContainer}>
                    <StyledText variant="h4">{date}</StyledText>
                    <View style={styles.notificationsList}>
                      {notifications
                        .filter(item => (isAll ? true : item.type === tabId))
                        .map(item => (
                          <Notification key={item.id} data={item} />
                        ))}
                    </View>
                  </View>
                ))}
            </View>
          </View>
        </ScrollView>
      </View>
    </>
  );
};
