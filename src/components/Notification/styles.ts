import { StyleSheet } from 'react-native';

import { baseTheme } from 'ui/theme';

export const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: baseTheme.gap.ultraBig,
  },
  imageContainer: {
    width: baseTheme.size.mediumPlus,
    height: baseTheme.size.mediumPlus,
    borderRadius: baseTheme.border.medium,
    backgroundColor: baseTheme.bg.container,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    flexShrink: 0,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  content: {
    gap: baseTheme.gap.big,
    flexDirection: 'row',
    justifyContent: 'space-between',
    flex: 1,
  },
  contentContainer: {
    gap: baseTheme.gap.extraMedium,
    flex: 1,
    minWidth: 0,
  },
  infoNew: {
    width: baseTheme.size.ultraSmall,
    height: baseTheme.size.ultraSmall,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    lineHeight: baseTheme.lineHeights.small,
  },
  sum: {
    color: baseTheme.colors.brands,
    fontFamily: baseTheme.fonts.semiBold,
    marginBottom: baseTheme.paddings.ultraMini,
  },
  footerText: {
    color: baseTheme.colors.dark,
    marginTop: baseTheme.paddings.ultraMini,
  },
  descriptionContainer: {},
});
