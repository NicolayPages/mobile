import { StyleSheet } from 'react-native';

import { baseTheme } from 'ui/theme';

export const styles = StyleSheet.create({
  wrapper: {
    gap: baseTheme.gap.giant,
    paddingTop: baseTheme.paddings.big,
  },
  info: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoItem: {
    alignItems: 'center',
    paddingHorizontal: baseTheme.paddings.small,
    paddingVertical: baseTheme.paddings.mini,
    gap: baseTheme.gap.medium,
  },
  cards: {
    flexDirection: 'row',
    gap: baseTheme.gap.medium,
    alignItems: 'center',
  },
  button: {
    backgroundColor: baseTheme.bg.container,
    borderRadius: baseTheme.border.medium,
  },
  expenses: {
    gap: baseTheme.gap.extraGiant,
  },
  history: {
    gap: baseTheme.gap.giant,
  },
  historyItem: {
    gap: baseTheme.gap.extraBig,
  },
  list: {
    gap: baseTheme.gap.small,
  },
});
