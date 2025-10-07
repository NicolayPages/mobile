import { StyleSheet } from 'react-native';
import { baseTheme } from '../../ui/theme';

export const styles = StyleSheet.create({
  wrapper: {
    maxWidth: 198,
    minHeight: 98,
    borderRadius: baseTheme.border.medium,
    overflow: 'hidden',
  },
  container: {
    padding: 12,
  },
  content: {
    marginTop: 13,
    gap: 6,
  },
  info: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    justifyContent: 'space-between',
  },
  infoText: {
    color: baseTheme.colors.solid,
  },
});
