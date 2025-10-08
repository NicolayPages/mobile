import { StyleSheet } from 'react-native';

import { baseTheme } from 'ui/theme';

export const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    backgroundColor: baseTheme.bg.container,
    gap: baseTheme.gap.ultraBig,
    borderRadius: baseTheme.border.medium,
    maxHeight: baseTheme.size.big,
    padding: baseTheme.paddings.layout,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: baseTheme.gap.big,
  },
  contentImage: {
    width: baseTheme.size.extraMedium,
    height: baseTheme.size.extraMedium,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: baseTheme.border.extraMedium,
  },
  contentInfo: {
    gap: baseTheme.gap.extraSmall,
  },
  info: {
    gap: baseTheme.gap.extraSmall,
    alignItems: 'flex-end',
  },
  flexContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: baseTheme.gap.extraMedium,
  },
  label: {
    width: baseTheme.size.mini,
    height: baseTheme.size.mini,
    borderRadius: baseTheme.border.small,
  },
  infoText: {
    color: baseTheme.colors.gray,
  },
});
