import { FC } from 'react';
import { Image, View } from 'react-native';

import { INotification } from 'types/model';

import { Label, StyledText } from 'ui/components';

import { formatNumber } from 'utils/formatNumber';

import { styles } from './styles';

interface Props {
  data: INotification;
}

export const Notification: FC<Props> = ({ data }) => {
  const {
    title,
    sum,
    card,
    cardSum,
    info,
    isNew,
    image,
    icon: Icon,
    description,
  } = data;
  return (
    <View style={styles.wrapper}>
      <View style={styles.content}>
        <View style={styles.imageContainer}>
          {!!image && <Image style={styles.image} source={image} />}
          {!!Icon && <Icon />}
        </View>
        <View style={styles.contentContainer}>
          <StyledText style={styles.text} variant="link">
            {title}
          </StyledText>
          <View style={styles.descriptionContainer}>
            {!!sum?.toString() && (
              <StyledText style={styles.sum} variant="h1">
                {`${sum < 0 ? '-' : '+'}$${formatNumber(Math.abs(sum))}`}
              </StyledText>
            )}

            {!!description && (
              <StyledText style={styles.text}>{description}</StyledText>
            )}
            {!!card && <StyledText style={styles.text}>{card}</StyledText>}
            {!!cardSum && (
              <StyledText style={styles.text}>
                ${formatNumber(cardSum)}
              </StyledText>
            )}
            <StyledText variant="label" style={styles.footerText}>
              {info}
            </StyledText>
          </View>
        </View>
      </View>
      {!!isNew && (
        <View style={styles.infoNew}>
          <Label />
        </View>
      )}
    </View>
  );
};
