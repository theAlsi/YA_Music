import React, { useEffect, useRef } from 'react';

import {
  View,
  NativeModules,
  NativeEventEmitter,
  StyleSheet,
  Animated,
} from 'react-native';

import { COLOR_BUTTON } from '@shared/theme';

const { VLCPlayerModule } = NativeModules;
const emitter = new NativeEventEmitter(VLCPlayerModule);

export function LoudnessMeter() {
  const level = useRef(new Animated.Value(0)).current;
  const currentValue = useRef(0);

  useEffect(() => {
    const sub = emitter.addListener('onLoudnessUpdate', ({ normalized }) => {
      const isRising = normalized > currentValue.current;
      currentValue.current = normalized;

      Animated.timing(level, {
        toValue: normalized,
        duration: isRising ? 30 : 350,
        useNativeDriver: false,
      }).start();
    });
    return () => sub.remove();
  }, []);

  const width = level.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  const backgroundColor = level.interpolate({
    inputRange: [0, 0.6, 0.85, 1],
    outputRange: ['#4cd964', '#4cd964', '#ffcc00', '#ff3b30'],
  });
  return (
    <View style={styles.track}>
      <Animated.View style={[styles.fill, { width, backgroundColor }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 8,
    width: '100%',
    backgroundColor: COLOR_BUTTON,
    borderRadius: 4,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 4,
  },
});
