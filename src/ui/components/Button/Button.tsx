import { FC, ReactNode } from 'react';
import { Pressable } from 'react-native';

import { styles } from './styles';

interface Props {
  children?: ReactNode;
  onPress?: () => void;
  height?: number;
  width?: number;
}

export const Button: FC<Props> = ({ children, onPress, height, width }) => {
  return (
    <Pressable onPress={onPress} style={[styles.wrapper, { height, width }]}>
      {children}
    </Pressable>
  );
};
