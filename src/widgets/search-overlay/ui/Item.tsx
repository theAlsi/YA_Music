import React, { useMemo, useState } from 'react';

import { Animated, Image, Pressable, Text, View } from 'react-native';

import { useTheme } from '@shared/theme';
import { IconButton } from '@shared/ui';

import { useItemStyles } from './SearchOverlay.styles';

interface ItemProps {
  cover: string;
  title: string;
  text?: string;
  isActive?: boolean;
  onClick: () => void;
  onDownLoad: () => void;
}

const ItemComponent = ({
  cover,
  title,
  text,
  isActive = false,
  onClick,
  onDownLoad,
}: ItemProps) => {
  const styles = useItemStyles();
  const { size, colors } = useTheme();

  const [isHovered, setIsHovered] = useState(false);

  const image = useMemo(
    () => (cover ? `https://${cover?.replace('%%', size.album)}` : null),
    [cover],
  );

  const wrapperStyle = {
    ...styles.wrapper,
    backgroundColor: isHovered || isActive ? colors.color_accent : 'inherit',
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
        <View style={styles.wrapperHeader}>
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
        </View>

        {isHovered && (
          <IconButton
            name="download-outline"
            color={colors.color_active}
            size={24}
            onPress={onDownLoad}
          />
        )}
      </Animated.View>
    </Pressable>
  );
};

export const Item = React.memo(ItemComponent);
