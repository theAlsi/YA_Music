import { useEffect, useRef, useState } from 'react';

import {
  Animated,
  LayoutChangeEvent,
  PanResponder,
  StyleSheet,
  View,
} from 'react-native';

import { COLOR_ACTIVE, COLOR_BUTTON } from '@shared/theme';

interface ProgressBarProps {
  duration: number;
  ratio: number;

  onSeekPlayer?: (position: number) => void;
  onDragging?: (isDragging: boolean) => void;
}

export function ProgressBar({
  duration,
  ratio,
  onSeekPlayer,
  onDragging,
}: ProgressBarProps) {
  const trackWidthRef = useRef(0);
  const currentDuration = useRef(0);

  const currentPositionRef = useRef(0);
  const startPositionRef = useRef(0);

  const [isDragging, setIsDragging] = useState(false);

  const progressAnim = useRef(new Animated.Value(0)).current;
  const thumbPosition = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    currentDuration.current = duration;
  }, [duration]);

  useEffect(() => {
    const pixelPosition = ratio * trackWidthRef.current;

    currentPositionRef.current = pixelPosition;

    progressAnim.setValue(pixelPosition);
    thumbPosition.setValue(pixelPosition);
  }, [duration, ratio]);

  useEffect(() => {
    onDragging?.(isDragging);
  }, [isDragging]);

  const onTrackLayout = (e: LayoutChangeEvent) => {
    const width = e.nativeEvent.layout.width;

    trackWidthRef.current = width;
    // setTrackWidth(width);
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,

      onPanResponderGrant: () => {
        setIsDragging(true);
        startPositionRef.current = currentPositionRef.current;
      },

      onPanResponderMove: (_, gestureState) => {
        const newPosition = startPositionRef.current + gestureState.dx;

        const newPixel = Math.max(
          0,
          Math.min(trackWidthRef.current, newPosition),
        );

        progressAnim.setValue(newPixel);
        thumbPosition.setValue(newPixel);

        currentPositionRef.current = newPixel;
      },

      onPanResponderRelease: async () => {
        setIsDragging(false);

        const finalValue =
          (currentDuration.current * currentPositionRef.current) /
          trackWidthRef.current;

        onSeekPlayer?.(finalValue);
      },
    }),
  ).current;

  return (
    <View style={styles.container}>
      <View
        style={styles.track}
        onLayout={onTrackLayout}
        {...panResponder.panHandlers}
      >
        <Animated.View style={[styles.fill, { width: progressAnim }]} />

        <Animated.View
          style={[styles.thumb, { transform: [{ translateX: thumbPosition }] }]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    width: '100%',
    alignItems: 'center',
    flexDirection: 'row',
  },
  track: {
    height: 4,
    backgroundColor: COLOR_BUTTON,
    borderRadius: 2,
    width: '100%',
    justifyContent: 'center',
  },
  fill: {
    position: 'absolute',
    left: 0,
    height: 4,
    backgroundColor: COLOR_ACTIVE,
    borderRadius: 2,
  },
  thumb: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLOR_ACTIVE,
  },
});
