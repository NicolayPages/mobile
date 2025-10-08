import { ImageSourcePropType } from 'react-native';

export interface ITransaction {
  name: string;
  description: string;
  sum: number;
  datetime: string;
  image: ImageSourcePropType;
  labelColor: string;
}
