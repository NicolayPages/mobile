import { FC } from 'react';
import { View } from 'react-native';

import { useTypedNavigation } from 'hooks/useTypedNavigation';

import { Button, StyledText } from 'ui/components';
import { Arrow, Message } from 'ui/icons';
import { baseTheme } from 'ui/theme';

import { styles } from './styles';

interface Props {
  title?: string;
}
const { small } = baseTheme.size;

export const Header: FC<Props> = ({ title = '' }) => {
  const { goBack } = useTypedNavigation();

  return (
    <View style={styles.wrapper}>
      <Button width={small} height={small} onPress={goBack}>
        <Arrow />
      </Button>
      <StyledText variant="h1">{title}</StyledText>
      <Button width={small} height={small}>
        <Message />
      </Button>
    </View>
  );
};
