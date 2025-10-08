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
  notificationContainer: {
    width: '100%',
    padding: baseTheme.paddings.layout,
    gap: baseTheme.gap.ultraBig,
    borderColor: baseTheme.colors.border,
    borderBottomWidth: 1,
  },
  notificationsList: {
    gap: baseTheme.gap.giant,
  },
});
