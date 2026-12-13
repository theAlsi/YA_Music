import { useEffect, useRef } from 'react';

import {
  Animated,
  LayoutChangeEvent,
  PanResponder,
  Text,
  View,
} from 'react-native';

import { useTheme } from '@shared/theme';

import { useStyles } from './Slider.styles';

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
  const styles = useStyles();
  const { size } = useTheme();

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
    const ratio = value / size.band;

    return ratio * (trackHeight.current / 2);
  };

  const onTrackLayout = (e: LayoutChangeEvent) => {
    const height = e.nativeEvent.layout.height - size.thumb_y;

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
        const currentValue = (clampedOffset / halfHeight) * size.band;
        onValueChange?.(currentValue * -1);
      },
      onPanResponderRelease: () => {
        const finalValue =
          (currentPositionRef.current / (trackHeight.current / 2)) * size.band;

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
