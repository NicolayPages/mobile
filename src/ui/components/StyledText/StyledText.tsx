import React, { FC, ReactNode } from 'react';
import { StyleProp, Text, TextStyle } from 'react-native';

import { textVariants } from 'constants/textVariants';

import { styles } from './styles';

interface Props {
  variant?: keyof typeof textVariants;
  style?: StyleProp<TextStyle>;
  children?: ReactNode;
  numberOfLines?: number;
}

export const StyledText: FC<Props> = ({
  variant = textVariants.text,
  style,
  children,
  ...props
}) => {
  return (
    <Text style={[styles.common, styles[variant], style]} {...props}>
      {children}
    </Text>
  );
};
