import { notificationTypes } from 'constants/notificationTypes';

import { INotificationData } from 'types/model';

import { Shield, Transfer, Travel } from 'ui/icons';
import { images } from 'ui/images';

const { all, payments, system, delivery, travel } = notificationTypes;

export const tabsData = [
  { id: all, name: 'All' },
  { id: payments, name: 'Payments' },
  { id: system, name: 'System' },
  { id: delivery, name: 'Delivery' },
  { id: travel, name: 'Travel' },
];

export const notificationsData: INotificationData[] = [
  {
    date: 'Today, 17 June',
    notifications: [
      {
        id: 1,
        type: payments,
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
        type: travel,
        description:
          'Would you like to visit new countries? Maybe it’s your time!',
        info: '16 June 2025, 23:08 · Travel',
        icon: Travel,
      },
      {
        id: 3,
        title: 'Sent to •• 2041',
        type: payments,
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
        type: system,
        title: 'New login into account',
        description:
          'You have logged in from a new location: iOS 26.0.1 · 109.255.84.7 · Spain',
        info: '24 March 2025, 15:44 · Security',
        icon: Shield,
      },
    ],
  },
];
