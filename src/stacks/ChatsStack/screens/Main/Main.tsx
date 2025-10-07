import { StackNavigationProp } from '@react-navigation/stack';
import React, { FC } from 'react';
import { View } from 'react-native';
import { ChatsStackParamList } from '../../types';

import { StyledText } from 'ui/components';
import { mixins } from 'ui/theme/mixins';

interface Props {
  navigation: StackNavigationProp<ChatsStackParamList, 'Main'>;
}

export const Main: FC<Props> = () => {
  return (
    <View style={[mixins.page, mixins.center]}>
      <StyledText variant="h2">Chats</StyledText>
    </View>
  );
};
