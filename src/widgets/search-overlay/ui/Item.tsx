import React, { useMemo, useState } from 'react';

import {
  Animated,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  ALBUM_SIZE,
  COLOR_ACCENT,
  COLOR_TEXT_BASE,
  COLOR_TEXT_SECONDARY,
  HEIGHT_TRACK_ITEM,
  RADIUS_PANEL,
} from '@shared/theme';

interface ItemProps {
  cover: string;
  title: string;
  text?: string;
  isActive?: boolean;
  onClick: () => void;
}

const ItemComponent = ({
  cover,
  title,
  text,
  isActive = false,
  onClick,
}: ItemProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const image = useMemo(
    () => (cover ? `https://${cover?.replace('%%', ALBUM_SIZE)}` : null),
    [cover],
  );

  const wrapperStyle = {
    ...styles.wrapper,
    backgroundColor: isHovered || isActive ? COLOR_ACCENT : 'inherit',
  };

  return (
    <Pressable onPress={onClick}>
      <Animated.View
        style={wrapperStyle}
        {...({
          onMouseEnter: () => setIsHovered(true),
          onMouseLeave: () => setIsHovered(false),
        } as any)}
      >
        <View style={styles.wrapperImage}>
          {image && <Image style={styles.image} source={{ uri: image }} />}
        </View>

        <View>
          <Text style={styles.textTitle}>{title}</Text>

          {text && (
            <Text style={styles.text} numberOfLines={2}>
              {text}
            </Text>
          )}
        </View>
      </Animated.View>
    </Pressable>
  );
};

export const Item = React.memo(ItemComponent);

const styles = StyleSheet.create({
  wrapper: {
    height: HEIGHT_TRACK_ITEM,
    flexDirection: 'row',
    borderRadius: RADIUS_PANEL,
    overflow: 'hidden',
    paddingVertical: 8,
    paddingLeft: 20,
    paddingRight: 16,
    gap: 8,
    cursor: 'pointer',
  },
  wrapperImage: {
    height: '100%',
    aspectRatio: 1,
    borderRadius: 4,
    overflow: 'hidden',
  },
  image: {
    height: '100%',
    aspectRatio: 1 / 1,
  },
  textTitle: {
    color: COLOR_TEXT_BASE,
    fontSize: 14,
  },
  text: {
    fontSize: 10,
    color: COLOR_TEXT_SECONDARY,
  },
});
