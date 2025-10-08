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
  },
  image: {
    width: '100%',
    height: '100%',
  },
  content: {
    gap: baseTheme.gap.big,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  contentContainer: {
    gap: baseTheme.gap.extraMedium,
    //borderWidth: 1,
    //borderColor: 'red',
    //flex: 1,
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
