import { StyleSheet } from 'react-native';

import { baseTheme } from 'ui/theme';

export const styles = StyleSheet.create({
  common: {
    color: baseTheme.colors.solid,
  },

  h1: {
    fontFamily: baseTheme.fonts.medium,
    fontSize: baseTheme.fontSizes.extraBig,
    lineHeight: baseTheme.lineHeights.extraBig,
  },
  h2: {
    fontFamily: baseTheme.fonts.semiBold,
    fontSize: baseTheme.fontSizes.big,
  },
  h3: {
    fontFamily: baseTheme.fonts.medium,
    fontSize: baseTheme.fontSizes.medium,
  },
  h4: {
    fontFamily: baseTheme.fonts.semiBold,
    fontSize: baseTheme.fontSizes.extraSmall,
    textTransform: 'uppercase',
    color: baseTheme.colors.secondary,
  },
  text: {
    fontFamily: baseTheme.fonts.regular,
    fontSize: baseTheme.fontSizes.small,
    color: baseTheme.colors.secondary,
  },
  link: {
    fontFamily: baseTheme.fonts.medium,
    fontSize: baseTheme.fontSizes.small,
  },
  label: {
    fontSize: baseTheme.fontSizes.extraSmall,
    fontFamily: baseTheme.fonts.regular,
  },
   info: {
    fontFamily: baseTheme.fonts.regular,
    fontSize: baseTheme.fontSizes.big,
    color: baseTheme.colors.secondary,
  },
});
