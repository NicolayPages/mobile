import { StyleSheet } from 'react-native';
import { baseTheme } from '../../ui/theme';

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: baseTheme.bg.primary,
    paddingHorizontal: baseTheme.paddings.layout,
    paddingBottom: baseTheme.paddings.layout,
  },
});
