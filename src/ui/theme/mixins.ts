import { StyleSheet } from 'react-native';

import { baseTheme } from './theme';

export const mixins = StyleSheet.create({
  page: {
    flex: 1,
    paddingHorizontal: baseTheme.paddings.layout,
    paddingBottom: baseTheme.paddings.layout,
    backgroundColor: baseTheme.bg.primary,
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
