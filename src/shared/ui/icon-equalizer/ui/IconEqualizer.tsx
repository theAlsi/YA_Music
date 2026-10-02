import { useEffect, useRef, useState } from 'react';

import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

import { COLOR_TEXT_SECONDARY } from '@shared/theme';

import { BAR_COUNT, BASE, TOP } from '../config';

interface IconEqualizerProps {
  playing: boolean;
  size?: number;
  style?: StyleProp<ViewStyle>;
}

export function IconEqualizer({
  playing,
  size = 20,
  style = {},
}: IconEqualizerProps) {
  const targetsRef = useRef(
    Array.from({ length: BAR_COUNT }, () => BASE * 1.5),
  );

  const [heights, setHeights] = useState(() =>
    Array(BAR_COUNT).fill(BASE * 1.5),
  );

  useEffect(() => {
    if (!playing) {
      // на паузе — «схлопываем» в базу
      setHeights(Array(BAR_COUNT).fill(BASE));
      targetsRef.current = Array(BAR_COUNT).fill(BASE);

      return;
    }

    const id = setInterval(() => {
      // новая цель для каждой полоски — случайная
      targetsRef.current = targetsRef.current.map(
        () => BASE + Math.random() * (TOP - BASE),
      );
      setHeights(targetsRef.current.slice());
    }, 200);

    return () => clearInterval(id);
  }, [playing]);

  const barWidth = Math.max(2, Math.floor(size / (BAR_COUNT * 2)));

  const lineStyle = (h: number, i: number) => ({
    ...styles.line,
    width: barWidth,
    borderRadius: barWidth / 2,
    marginLeft: i === 0 ? 0 : barWidth,
    height: Math.max(2, size * h),
  });

  return (
    <View style={[styles.wrap, style, { width: size, height: size }]}>
      {heights.map((h, i) => (
        <View key={i} style={lineStyle(h, i)} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  line: {
    backgroundColor: COLOR_TEXT_SECONDARY,
    alignSelf: 'flex-end',
  },
});
