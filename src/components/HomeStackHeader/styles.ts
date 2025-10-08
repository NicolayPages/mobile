import { StyleSheet } from 'react-native';

import { baseTheme } from 'ui/theme';

export const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    height: baseTheme.size.medium,
    backgroundColor: baseTheme.bg.primary,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: baseTheme.paddings.layout,
  },
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: baseTheme.gap.big,
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: baseTheme.gap.medium,
  },
  manContainer: {
    width: baseTheme.size.extraMedium,
    height: baseTheme.size.extraMedium,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
