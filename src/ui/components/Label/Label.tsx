import { FC } from 'react';
import { View } from 'react-native';

import { baseTheme } from 'ui/theme';

interface Props {
  color?: string;
  width?: number;
  height?: number;
  borderRadius?: number;
}
const size = baseTheme.size.mini;

export const Label: FC<Props> = ({
  width = size,
  height = size,
  color = baseTheme.colors.brands,
  borderRadius = baseTheme.border.small,
}) => {
  return (
    <View style={{ width, height, backgroundColor: color, borderRadius }} />
  );
};
