import React, { useEffect, useState } from 'react';

import {
  View,
  NativeModules,
  NativeEventEmitter,
  StyleSheet,
} from 'react-native';

import { LoudnessMeterSegment } from './LoudnessMeterSegment';

const { VLCPlayerModule } = NativeModules;
const emitter = new NativeEventEmitter(VLCPlayerModule);

const SEGMENTS = 30;

export function LoudnessMeter() {
  const [level, setLevel] = useState(0);

  useEffect(() => {
    const sub = emitter.addListener('onLoudnessUpdate', ({ normalized }) => {
      setLevel(normalized);
    });
    return () => sub.remove();
  }, []);

  return (
    <View style={styles.wrapper}>
      {Array.from({ length: SEGMENTS }).map((_, i) => (
        <LoudnessMeterSegment key={i} index={i} level={level} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    gap: 2,
    height: 8,
    justifyContent: 'space-around',
    borderWidth: 1,
  },
});
