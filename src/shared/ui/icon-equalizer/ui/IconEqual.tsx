import React from 'react';

import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

import { BAR_COUNT } from '../config';
import { Bar } from './Bar';

interface IconEqualizerProps {
  playing: boolean;
  size?: number;
  style?: StyleProp<ViewStyle>;
}

const IconEqualComponent = ({
  playing,
  size = 20,
  style,
}: IconEqualizerProps) => {
  const barWidth = Math.max(2, Math.floor(size / (BAR_COUNT * 2)));

  return (
    <View style={[styles.wrap, style, { width: size, height: size }]}>
      {Array.from({ length: BAR_COUNT }, (_, i) => (
        <Bar
          key={i}
          index={i}
          playing={playing}
          barWidth={barWidth}
          size={size}
        />
      ))}
    </View>
  );
};

export const IconEqual = React.memo(IconEqualComponent);

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    overflow: 'hidden',
  },
});
