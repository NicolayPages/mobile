import { StyleSheet } from 'react-native';

import { baseTheme } from 'ui/theme';

export const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: baseTheme.bg.primary,
    flexDirection: 'row',
    gap: baseTheme.gap.big,
    justifyContent: 'space-between',
    paddingVertical: baseTheme.paddings.extraSmall,
    paddingHorizontal: baseTheme.paddings.layout,
  },
  tab: {
    alignItems: 'center',
    gap: baseTheme.gap.extraMediumPlus,
  },
});
