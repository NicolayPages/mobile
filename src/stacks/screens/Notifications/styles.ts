import { StyleSheet } from 'react-native';

import { baseTheme } from 'ui/theme';

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: baseTheme.bg.primary,
  },
  container: {
    paddingBottom: baseTheme.paddings.layout,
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
  noData: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: baseTheme.paddings.big,
  },
});
