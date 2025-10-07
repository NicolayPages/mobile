import { StyleSheet } from 'react-native';
import { baseTheme } from '../../ui/theme';

export const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    height: 40,
    backgroundColor: baseTheme.bg.primary,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: baseTheme.paddings.layout,
  },
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  manContainer: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrContainer: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
