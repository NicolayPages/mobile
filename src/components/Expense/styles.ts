import { StyleSheet } from 'react-native';
import { baseTheme } from 'ui/theme';

export const styles = StyleSheet.create({
  wrapper: {
    gap: 16,
  },
  info: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textContainer: {
    flexDirection: 'row',
    gap: 6,
  },
  month: {
    color: baseTheme.colors.brands,
  },
});
