import { FC } from 'react';
import { Pressable, View } from 'react-native';
import { routes } from '../../constants/routes';
import { useTypedNavigation } from '../../hooks/useTypedNavigation';
import { Button, StyledText } from '../../ui/components';
import { Arrow, ArrowAction, Man, Message, QrCode } from '../../ui/icons';
import { styles } from './styles';

interface Props {
  title?: string;
}

export const Header: FC<Props> = ({ title = '' }) => {
  const { goBack } = useTypedNavigation();

  return (
    <View style={styles.wrapper}>
      <Button width={24} height={24} onPress={goBack}>
        <Arrow />
      </Button>
      <StyledText variant="h1">{title}</StyledText>
      <Button width={24} height={24}>
        <Message />
      </Button>
    </View>
  );
};
