import { useEffect, useRef, useState } from 'react';

import {
  Animated,
  LayoutRectangle,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';

import { BACKGROUND_SURFACE, RADIUS_PANEL } from '@shared/theme';

import { OverlayItem } from '../types';

const OPACITY_NULL = 0;

export function OverlayHost({
  item,
  onClose,
}: {
  item: OverlayItem | null;
  onClose: () => void;
}) {
  const { width: screenW, height: screenH } = useWindowDimensions();

  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.97)).current;

  const [size, setSize] = useState<LayoutRectangle>({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  });

  useEffect(() => {
    if (!item) return;

    setSize({ x: 0, y: 0, width: 0, height: 0 });
    opacity.setValue(0);
    scale.setValue(0.97);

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
  }, [item?.id]);

  const anchor = item?.anchor;
  const placement = item?.placement ?? 'bottom-start';

  const GAP = 8;
  const MARGIN = 18;

  const measured = size.width > 0 && size.height > 0;

  let top = 0;
  let left = 0;

  if (anchor && measured) {
    // 1) Базовая ориентация по вертикали + флип при нехватке места
    const spaceBelow = screenH - (anchor.y + anchor.height) - GAP;
    const spaceAbove = anchor.y - GAP;
    const wantedBottom = placement.startsWith('bottom');

    const fitsBelow = spaceBelow >= size.height;
    const fitsAbove = spaceAbove >= size.height;

    let placeBottom = wantedBottom;

    if (wantedBottom && !fitsBelow && fitsAbove) placeBottom = false;
    else if (!wantedBottom && !fitsAbove && fitsBelow) placeBottom = true;

    // Если нигде не помещается — кладём с той стороны, где больше места
    if (!fitsBelow && !fitsAbove) {
      placeBottom = spaceBelow >= spaceAbove;
    }

    top = placeBottom
      ? anchor.y + anchor.height + GAP
      : anchor.y - size.height - GAP;

    // 2) Горизонталь + флип start/end при нехватке места
    const wantedEnd = placement.endsWith('end');
    let leftStart = anchor.x;
    let leftEnd = anchor.x + anchor.width - size.width;

    // Проверяем, влезает ли выбранный вариант в экран
    const fitsStart =
      leftStart >= MARGIN && leftStart + size.width <= screenW - MARGIN;
    const fitsEnd =
      leftEnd >= MARGIN && leftEnd + size.width <= screenW - MARGIN;

    if (wantedEnd && !fitsEnd && fitsStart) left = leftStart;
    else if (!wantedEnd && !fitsStart && fitsEnd) left = leftEnd;
    else left = wantedEnd ? leftEnd : leftStart;

    // 3) Финальный clamp по горизонтали (страховка от очень широких popup)
    left = Math.max(MARGIN, Math.min(left, screenW - size.width - MARGIN));

    // 4) Clamp по вертикали
    top = Math.max(MARGIN, Math.min(top, screenH - size.height - MARGIN));
  }

  const visible = !!item;

  return (
    <View
      style={[StyleSheet.absoluteFill, styles.overlay]}
      pointerEvents={visible ? 'box-none' : 'none'}
    >
      {item?.closeOnOutsidePress && (
        <Pressable
          style={[StyleSheet.absoluteFill, styles.backdrop]}
          onPress={onClose}
        />
      )}

      <Animated.View
        key={item?.id ?? 'empty'}
        pointerEvents={visible ? 'auto' : 'none'}
        onLayout={e => setSize(e.nativeEvent.layout)}
        style={[
          styles.content,
          anchor &&
            measured && {
              top,
              left,
            },
          !measured && styles.opacityZero,
          {
            opacity: visible ? opacity : OPACITY_NULL,
            transform: [{ scale }],
          },
        ]}
      >
        {item?.render({ id: item.id, close: onClose })}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    alignItems: 'center',
    justifyContent: 'center',
  },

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

  opacityZero: {
    opacity: 0,
  },
});
