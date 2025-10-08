import { StyleSheet } from 'react-native';
import { baseTheme } from 'ui/theme';

export const styles = StyleSheet.create({
  wrapper: {
    gap: 24,
    paddingTop: 24,
  },
  info: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoItem: {
    alignItems: 'center',
    paddingHorizontal: 11.5,
    paddingVertical: 7.5,
    gap: 8,
  },
  cards: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  button: {
    backgroundColor: baseTheme.bg.container,
    borderRadius: baseTheme.border.medium,
  },
  expenses: {
    gap: 32,
  },
  history: {
    gap: 24,
  },
  historyItem: {
    gap: 10,
  },
  list: {
    gap: 4,
  },
});
