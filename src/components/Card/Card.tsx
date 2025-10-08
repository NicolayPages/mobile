import { FC } from 'react';
import { ImageBackground, View } from 'react-native';

import { cardType } from 'constants/cardType';

import { ICard } from 'types/model';

import { StyledText } from 'ui/components';
import { Ovals } from 'ui/icons';
import { images } from 'ui/images';

import { formatNumber } from 'utils/formatNumber';

import { styles } from './styles';

interface Props extends Partial<Omit<ICard, 'id'>> {}

export const Card: FC<Props> = ({ type = 'debit', sum = 0, num = '' }) => {
  return (
    <View style={styles.wrapper}>
      <ImageBackground source={images[type]} style={styles.container}>
        <Ovals />
        <View style={styles.content}>
          <StyledText variant="h2">${formatNumber(sum)}</StyledText>
          <View style={styles.info}>
            <StyledText style={styles.infoText}>{cardType[type]}</StyledText>
            <StyledText style={styles.infoText}>{num}</StyledText>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};
