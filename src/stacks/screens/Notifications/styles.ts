import { StyleSheet } from 'react-native';

import { baseTheme } from 'ui/theme';

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    paddingBottom: baseTheme.paddings.layout,
    backgroundColor: baseTheme.bg.primary,
  },
  tabs: {
    paddingHorizontal: baseTheme.paddings.layout,
  },
  notifications: {},
});
