import { useState } from 'react';

import { Pressable, StyleProp, StyleSheet, ViewStyle } from 'react-native';

import Icon from 'react-native-vector-icons/Ionicons';

interface IconButtonProps {
  name: string;
  color: string;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
  size: number;
  onPress: () => void;
}

export function IconButton({
  name,
  disabled = false,
  color,
  size,
  onPress,
  style,
}: IconButtonProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <Pressable
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      onPress={onPress}
      style={({ pressed }) => [
        styles.icon,
        style,
        { opacity: !hovered || pressed || disabled ? 0.6 : 1 },
      ]}
      disabled={disabled}
    >
      <Icon name={name} size={size} color={color} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  icon: {
    cursor: 'pointer',
  },
});
