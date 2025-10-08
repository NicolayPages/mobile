import { ICard } from 'types/model';

import { Delivery, Gift, Support, Travel } from 'ui/icons';

import { images } from 'ui/images';
import { baseTheme } from 'ui/theme';

export const infoData = [
  { id: 1, title: 'Travel', icon: Travel },
  { id: 2, title: 'Delivery', icon: Delivery },
  { id: 3, title: 'Bonuses', icon: Gift },
  { id: 4, title: 'Support', icon: Support },
];

export const cardsInfo: ICard[] = [
  { id: 1.1, type: 'debit', num: '•• 4385', sum: 4098.12 },
  { id: 1.2, type: 'virtual', num: '•• 9081', sum: 14.71 },
];

export const transactionsData = [
  {
    date: 'Today',
    transactions: [
      {
        name: 'Matthew Billson',
        datetime: 'Jun 9, 12:08',
        description: 'Money Transfer',
        image: images.man,
        sum: 56.19,
        labelColor: baseTheme.colors.orange,
      },
    ],
  },
  {
    date: 'Yesterday',
    transactions: [
      {
        name: 'Starbucks',
        datetime: 'Jun 8, 19:21',
        description: 'Food',
        image: images.starbacks,
        sum: 122.47,
        labelColor: baseTheme.colors.brands,
      },
      {
        name: 'Netflix',
        datetime: 'Jun 8, 08:53',
        description: 'Entertainment',
        image: images.netflix,
        sum: 13.17,
        labelColor: baseTheme.colors.sun,
      },
    ],
  },
];
