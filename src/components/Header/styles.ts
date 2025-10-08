import { StyleSheet } from 'react-native';

import { baseTheme } from 'ui/theme';

export const styles = StyleSheet.create({
  wrapper: {
    height: baseTheme.size.extraBig,
    width: '100%',
    backgroundColor: baseTheme.bg.primary,
    paddingHorizontal: baseTheme.paddings.layout,
    paddingVertical: baseTheme.paddings.layoutPlus,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: baseTheme.gap.big,
  },
});
