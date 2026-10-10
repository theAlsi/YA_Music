import { useEffect, useRef, useState } from 'react';

import {
  Animated,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';

import { BACKGROUND_SURFACE, RADIUS_PANEL } from '@shared/theme';

import { OverlayItem } from '../types';

export function OverlayHost({
  item,
  onClose,
}: {
  item: OverlayItem;
  onClose: () => void;
}) {
  const {
    anchor,
    placement = 'bottom-start',
    render,
    closeOnOutsidePress = true,
  } = item;

  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.97)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 140,
        useNativeDriver: false,
      }),

      Animated.spring(scale, {
        toValue: 1,
        friction: 12,
        tension: 120,
        useNativeDriver: false,
      }),
    ]).start();
  }, []);

  const { width: screenW, height: screenH } = useWindowDimensions();
  const [size, setSize] = useState({ width: 0, height: 0 });

  const GAP = 8;
  const EDGE = 8;

  let top = 0;
  let left = 0;

  if (anchor) {
    if (placement.startsWith('bottom')) {
      top = anchor.y + anchor.height + GAP;
    } else {
      top = anchor.y - size.height - GAP;
    }

    if (placement.endsWith('start')) {
      left = anchor.x;
    } else {
      left = anchor.x + anchor.width - size.width;
    }
  } else {
    // по центру экрана
    top = (screenH - size.height) / 2;
    left = (screenW - size.width) / 2;
  }

  // не даём вылезать за границы экрана
  left = Math.max(EDGE, Math.min(left, screenW - size.width - EDGE));
  top = Math.max(EDGE, Math.min(top, screenH - size.height - EDGE));

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      {closeOnOutsidePress && (
        <Pressable
          style={[StyleSheet.absoluteFill, styles.backdrop]}
          onPress={onClose}
        />
      )}

      <Animated.View
        onLayout={e => setSize(e.nativeEvent.layout)}
        style={[
          styles.content,
          {
            top,
            left,
            opacity,
            transform: [{ scale }],
          },
        ]}
      >
        {render({ close: onClose })}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    backgroundColor: 'rgba(0, 0, 0, 0.18)',
  },

  content: {
    position: 'absolute',
    backgroundColor: BACKGROUND_SURFACE,
    borderRadius: RADIUS_PANEL,
    boxShadow:
      '0px 20px 60px rgba(0, 0, 0, 0.50), 0px 0px 30px rgba(79, 140, 255, 0.06)',
  },
});
