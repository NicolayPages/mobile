import React, { FC } from 'react';
import { View } from 'react-native';

import { IProgressBarSegment } from 'types/model';

import { baseTheme } from 'ui/theme';

import { styles } from './styles';

interface Props {
  segments?: IProgressBarSegment[];
  height?: number;
  borderRadius?: number;
  gap?: number;
}

export const ProgressBar: FC<Props> = ({
  segments = [],
  height = baseTheme.size.extraSmall,
  borderRadius = baseTheme.border.small,
  gap = baseTheme.gap.extraSmall,
}) => {
  if (!segments.length) {
    return <View style={[styles.bar, { height }]} />;
  }

  const totalCount = segments.reduce((sum, seg) => sum + seg.count, 0);

  return (
    <View style={[styles.bar, { height }]}>
      {segments.map((segment, index) => {
        const share = segment.count / totalCount;
        return (
          <View
            key={`${segment.type}-${index}`}
            style={[
              styles.segment,
              {
                flex: share,
                backgroundColor: segment.color,
                borderRadius: borderRadius,
                marginRight: index < segments.length - 1 ? gap : 0,
              },
            ]}
          />
        );
      })}
    </View>
  );
};
