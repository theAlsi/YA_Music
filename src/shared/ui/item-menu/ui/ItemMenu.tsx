import React, { useState } from 'react';

import { Animated, Pressable, StyleSheet, Text } from 'react-native';

import Icon from 'react-native-vector-icons/Ionicons';

import { COLOR_ACCENT, COLOR_TEXT_SECONDARY } from '@shared/theme';

interface ItemMenuProps {
  id: string;
  iconName: string;
  text: string;
  onPress: (id: string) => void;
}

const ItemMenuComponent = ({ id, iconName, text, onPress }: ItemMenuProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const handlePress = () => {
    onPress(id);
  };

  return (
    <Pressable onPress={handlePress}>
      <Animated.View
        style={[styles.item, isHovered && styles.hovered]}
        {...({
          onMouseEnter: () => setIsHovered(true),
          onMouseLeave: () => setIsHovered(false),
        } as any)}
      >
        <Icon name={iconName} size={20} color={COLOR_TEXT_SECONDARY} />

        <Text style={styles.text}>{text}</Text>
      </Animated.View>
    </Pressable>
  );
};

export const ItemMenu = React.memo(ItemMenuComponent);

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    gap: 8,
    opacity: 0.4,
    cursor: 'pointer',
    padding: 8,
    borderRadius: 8,
    paddingRight: 16,
  },
  hovered: {
    opacity: 1,
    backgroundColor: COLOR_ACCENT,
  },
  text: {
    color: COLOR_TEXT_SECONDARY,
  },
});
