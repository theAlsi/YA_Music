import React, { useEffect } from 'react';

import { StyleSheet } from 'react-native';

import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { COLOR_TEXT_SECONDARY } from '@shared/theme';

import { BASE, TOP } from '../config';

interface BarProps {
  index: number;
  playing: boolean;
  barWidth: number;
  size: number;
}

const BarComponent = ({ playing, index, size, barWidth }: BarProps) => {
  const progress = useSharedValue(0.5);

  useEffect(() => {
    if (!playing) {
      cancelAnimation(progress);

      progress.value = withTiming(0, {
        duration: 200,
        easing: Easing.out(Easing.ease),
      });
      return;
    }

    // разные периоды и задержки — чтобы полоски не были синхронными
    const duration = 380 + index * 90;
    const delay = index * 60;

    progress.value = withDelay(
      delay,
      withRepeat(
        withTiming(1, {
          duration,
          easing: Easing.inOut(Easing.ease),
        }),
        -1,
        true, // reverse: 0 → 1 → 0 → 1 …
      ),
    );

    return () => cancelAnimation(progress);
  }, [playing, index, progress]);

  const barDynamicStyle = {
    width: barWidth,
    borderRadius: barWidth / 2,
    marginLeft: index === 0 ? 0 : barWidth,
  };

  const animatedStyle = useAnimatedStyle(() => {
    const h = BASE + progress.value * (TOP - BASE);
    return { height: Math.max(2, size * h) };
  });

  return (
    <Animated.View style={[styles.line, barDynamicStyle, animatedStyle]} />
  );
};

export const Bar = React.memo(BarComponent);

const styles = StyleSheet.create({
  line: {
    backgroundColor: COLOR_TEXT_SECONDARY,
    alignSelf: 'flex-end',
  },
});
