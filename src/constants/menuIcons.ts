import { SvgProps } from 'react-native-svg';
import { RouteName } from '../types/navigation';
import { Home, Payment, Clock, Chart, Chat } from '../ui/icons';
import { FC } from 'react';

export const menuIcons: Record<RouteName, FC<SvgProps>> = {
  Home: Home,
  Payments: Payment,
  History: Clock,
  Analytics: Chart,
  Chats: Chat,
  Notifications: Chat,
};
