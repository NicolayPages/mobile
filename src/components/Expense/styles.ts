import { StyleSheet } from 'react-native';

import { baseTheme } from 'ui/theme';

export const styles = StyleSheet.create({
  wrapper: {
    gap: baseTheme.gap.ultraBig,
  },
  info: {
    flexDirection: 'row',
    gap: baseTheme.gap.big,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textContainer: {
    flexDirection: 'row',
    gap: baseTheme.gap.extraMedium,
  },
  month: {
    color: baseTheme.colors.brands,
  },
});
