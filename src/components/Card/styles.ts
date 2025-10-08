import { StyleSheet } from 'react-native';

import { baseTheme } from 'ui/theme';

export const styles = StyleSheet.create({
  wrapper: {
    maxWidth: baseTheme.size.ultraGiant,
    height: baseTheme.size.giant,
    borderRadius: baseTheme.border.medium,
    overflow: 'hidden',
  },
  container: {
    padding: baseTheme.paddings.medium,
  },
  content: {
    marginTop: baseTheme.paddings.mediumPlus,
    gap: baseTheme.gap.extraMedium,
  },
  info: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: baseTheme.gap.extraBig,
    justifyContent: 'space-between',
  },
  infoText: {
    color: baseTheme.colors.solid,
  },
});
