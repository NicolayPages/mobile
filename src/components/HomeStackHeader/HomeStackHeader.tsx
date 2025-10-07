import { FC } from 'react';
import { Pressable, View } from 'react-native';
import { routes } from '../../constants/routes';
import { useTypedNavigation } from '../../hooks/useTypedNavigation';
import { StyledText } from '../../ui/components';
import { ArrowAction, Man, QrCode } from '../../ui/icons';
import { styles } from './styles';

interface Props {}

export const HomeStackHeader: FC<Props> = ({}) => {
  const { navigate } = useTypedNavigation();

  const onNavigate = () => {
    navigate(routes.main.screens.notifications.name);
  };
  return (
    <View style={styles.wrapper}>
      <Pressable style={styles.profile} onPress={onNavigate}>
        <View style={styles.manContainer}>
          <Man />
        </View>
        <View style={styles.action}>
          <StyledText variant="h3">Charlotte</StyledText>
          <ArrowAction />
        </View>
      </Pressable>
      <Pressable style={styles.qrContainer}>
        <QrCode />
      </Pressable>
    </View>
  );
};
