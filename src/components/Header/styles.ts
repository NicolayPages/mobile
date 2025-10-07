import { StyleSheet } from 'react-native';
import { baseTheme } from '../../ui/theme';

export const styles = StyleSheet.create({
  wrapper: {
    height: 57,
    width: '100%',
    backgroundColor: baseTheme.bg.primary,
    paddingHorizontal: 16,
    paddingVertical: 16.5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
});
