import { StyleSheet, View } from 'react-native';

import { SEGMENTS } from '../config';

interface LoudnessMeterSegmentProps {
  index: number;
  level: number;
}

export function LoudnessMeterSegment({
  index,
  level,
}: LoudnessMeterSegmentProps) {
  const threshold = index / SEGMENTS;
  const active = level > threshold;
  const color =
    index > SEGMENTS * 0.9
      ? '#ff3b30'
      : index > SEGMENTS * 0.6
      ? '#ff9500'
      : '#34c759';

  const styleActive = {
    ...styles.segment,
    backgroundColor: active ? color : '#898989',
  };

  return <View style={styleActive} />;
}

const styles = StyleSheet.create({
  segment: {
    width: 16,
    flex: 1,
    borderRadius: 2,
  },
});
