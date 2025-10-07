import { FC } from 'react';
import { StatusBar, View } from 'react-native';
import { baseTheme } from '../../ui/theme';
import { styles } from './styles';
import { StyledText } from '../../ui/components';

export const MainLayout: FC = () => {
  return (
    <>
      <StatusBar
        backgroundColor={baseTheme.bg.primary}
        barStyle="light-content"
      />

      <View style={styles.wrapper}>
        <StyledText>dfsds</StyledText>
      </View>
    </>
  );
};
