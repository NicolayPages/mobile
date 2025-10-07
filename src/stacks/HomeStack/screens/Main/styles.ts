import { StyleSheet } from 'react-native';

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
});
