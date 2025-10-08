import { FC } from 'react';
import { View } from 'react-native';

import { routes } from 'constants/routes';

import { useTypedNavigation } from 'hooks/useTypedNavigation';

import { Button, StyledText } from 'ui/components';
import { ArrowAction, Man, QrCode } from 'ui/icons';
import { baseTheme } from 'ui/theme';

import { styles } from './styles';

interface Props {}
const { medium } = baseTheme.size;
export const HomeStackHeader: FC<Props> = ({}) => {
  const { navigate } = useTypedNavigation();

  const onNavigate = () => {
    navigate(routes.main.screens.notifications.name);
  };
  return (
    <View style={styles.wrapper}>
      <Button style={styles.profile} onPress={onNavigate}>
        <View style={styles.manContainer}>
          <Man />
        </View>
        <View style={styles.action}>
          <StyledText variant="h3">Charlotte</StyledText>
          <ArrowAction />
        </View>
      </Button>
      <Button width={medium} height={medium}>
        <QrCode />
      </Button>
    </View>
  );
};
