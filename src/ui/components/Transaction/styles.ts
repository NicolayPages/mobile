import { StyleSheet } from 'react-native';
import { baseTheme } from 'ui/theme';

export const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    backgroundColor: baseTheme.bg.container,
    gap: 16,
    borderRadius: baseTheme.border.medium,
    maxHeight: 70,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  contentImage: {
    width: 36,
    height: 36,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
  contentInfo: {
    gap: 2,
  },
  info: {
    gap: 2,
    alignItems: 'flex-end',
  },
  flexContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  label: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  infoText: {
    color: baseTheme.colors.gray,
  },
});
