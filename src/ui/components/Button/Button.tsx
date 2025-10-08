import { FC, ReactNode } from 'react';
import { Pressable, StyleProp, ViewStyle } from 'react-native';

import { styles } from './styles';

interface Props {
  children?: ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  height?: number;
  width?: number;
  disabled?: boolean;
}

export const Button: FC<Props> = ({
  children,
  onPress,
  height,
  width,
  style,
  disabled = false,
}) => {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.wrapper,
        style,
        disabled && styles.disabled,
        { height, width },
      ]}
    >
      {children}
    </Pressable>
  );
};
