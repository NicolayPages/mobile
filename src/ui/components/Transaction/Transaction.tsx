import React, { FC } from 'react';
import { Image, View } from 'react-native';

import { ITransaction } from 'types/model';

import { formatNumber } from 'utils/formatNumber';

import { StyledText } from '../StyledText';
import { styles } from './styles';

interface Props {
  data: ITransaction;
}

export const Transaction: FC<Props> = ({ data }) => {
  const { name, description, sum, datetime, image, labelColor } = data;
  return (
    <View style={styles.wrapper}>
      <View style={styles.content}>
        <View style={styles.contentImage}>
          <Image style={styles.image} source={image} />
        </View>
        <View style={styles.contentInfo}>
          <StyledText variant="link">{name}</StyledText>
          <View style={styles.flexContainer}>
            <View style={[styles.label, { backgroundColor: labelColor }]} />
            <StyledText style={styles.infoText}>{description}</StyledText>
          </View>
        </View>
      </View>
      <View style={styles.info}>
        <StyledText variant="link">${formatNumber(sum)}</StyledText>
        <StyledText style={styles.infoText}>{datetime}</StyledText>
      </View>
    </View>
  );
};
