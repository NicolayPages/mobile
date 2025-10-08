import { FC } from 'react';
import { ImageSourcePropType } from 'react-native';
import { SvgProps } from 'react-native-svg';

import { TNotificationType } from './TNotificationType';

export interface INotification {
  id: number;
  title: string;
  sum?: number;
  card?: string;
  cardSum?: number;
  info: string;
  isNew?: boolean;
  image?: ImageSourcePropType;
  icon?: FC<SvgProps>;
  description?: string;
  type: TNotificationType;
}
