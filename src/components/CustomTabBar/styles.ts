import { StyleSheet } from 'react-native';
import { baseTheme } from '../../ui/theme';

export const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: baseTheme.bg.primary,
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  tab: {
    alignItems: 'center',
    gap: 7,
  },
});
