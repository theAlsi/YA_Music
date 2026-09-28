import { useEffect, useRef } from 'react';

import {
  Animated,
  LayoutChangeEvent,
  PanResponder,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  COLOR_ACTIVE,
  COLOR_BUTTON,
  COLOR_TEXT_BASE,
  COLOR_TEXT_SECONDARY,
} from '@shared/theme';

import { BAND_VALUE, THUMB_Y } from '../config';

/**
 * Значения меняются от -20 до +20
 */

interface SliderProps {
  band: string;
  initialValue?: number;
  min?: number;
  max?: number;
  isWidthAuto?: boolean;

  onValueChange?: (value: number) => void;
  onSlidingComplete?: (value: number) => void;
}

export function Slider({
  band,
  initialValue = 0,
  isWidthAuto = false,
  onValueChange,
  onSlidingComplete,
}: SliderProps) {
  const thumbPosition = useRef(new Animated.Value(0)).current;
  const currentPositionRef = useRef(0);
  const startPositionRef = useRef(0);
  const trackHeight = useRef(0);

  const initValue = () => {
    const pos = valueToOffset(initialValue * -1);
    thumbPosition.setValue(pos);
    currentPositionRef.current = pos;
  };

  useEffect(() => {
    initValue();
  }, [initialValue]);

  const valueToOffset = (value: number): number => {
    const ratio = value / BAND_VALUE;

    return ratio * (trackHeight.current / 2);
  };

  const onTrackLayout = (e: LayoutChangeEvent) => {
    const height = e.nativeEvent.layout.height - THUMB_Y;

    trackHeight.current = height;

    // Устанавливаем начальную позицию
    initValue();
  };

  const styleContainer = {
    ...styles.container,
    ...(!isWidthAuto && { width: 30 }),
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        startPositionRef.current = currentPositionRef.current;
      },
      onPanResponderMove: (_, gestureState) => {
        const newPos = startPositionRef.current + gestureState.dy;

        const halfHeight = trackHeight.current / 2;

        const clampedOffset = Math.max(
          -halfHeight,
          Math.min(halfHeight, newPos),
        );

        thumbPosition.setValue(clampedOffset);
        currentPositionRef.current = clampedOffset;

        // Обновляем значение
        const currentValue = (clampedOffset / halfHeight) * BAND_VALUE;
        onValueChange?.(currentValue * -1);
      },
      onPanResponderRelease: () => {
        const finalValue =
          (currentPositionRef.current / (trackHeight.current / 2)) * BAND_VALUE;

        onSlidingComplete?.(finalValue * -1);
      },
    }),
  ).current;

  return (
    <View style={styleContainer}>
      {/* Трек */}
      <View
        style={styles.track}
        onLayout={onTrackLayout}
        {...panResponder.panHandlers}
      >
        <Animated.View
          style={[
            styles.thumbGrad,
            { transform: [{ translateY: thumbPosition }] },
          ]}
        />

        <Animated.View
          style={[styles.thumb, { transform: [{ translateY: thumbPosition }] }]}
        />
      </View>

      <View>
        <Text style={styles.band}>{band}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    gap: 8,
    paddingVertical: 4,
  },
  track: {
    flex: 1,
    width: 6,
    backgroundColor: COLOR_BUTTON,
    borderRadius: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  thumb: {
    width: 15,
    height: THUMB_Y,
    borderRadius: 10,
    backgroundColor: COLOR_ACTIVE,
    borderWidth: 2,
    borderColor: COLOR_TEXT_BASE,
    position: 'absolute',
    cursor: 'pointer',
  },
  thumbGrad: {
    height: 60,
    width: 6,
    position: 'absolute',
    experimental_backgroundImage: `linear-gradient(0deg,${COLOR_BUTTON} 0%,${COLOR_ACTIVE} 50%,${COLOR_BUTTON} 100%)`,
  },
  band: {
    color: COLOR_TEXT_SECONDARY,
    fontSize: 12,
  },
});
