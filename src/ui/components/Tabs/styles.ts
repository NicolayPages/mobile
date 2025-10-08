import { StyleSheet } from 'react-native';

import { baseTheme } from 'ui/theme';

export const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  tab: {
    paddingHorizontal: baseTheme.paddings.mini,
    borderBottomWidth: 2,
  },
});
