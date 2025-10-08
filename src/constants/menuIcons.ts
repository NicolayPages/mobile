import { FC } from 'react';
import { SvgProps } from 'react-native-svg';

import { RouteName } from 'types/navigation';

import { Chart, Chat, Clock, Home, Payment } from 'ui/icons';

export const menuIcons: Record<RouteName, FC<SvgProps>> = {
  Home: Home,
  Payments: Payment,
  History: Clock,
  Analytics: Chart,
  Chats: Chat,
  Notifications: Chat,
};
