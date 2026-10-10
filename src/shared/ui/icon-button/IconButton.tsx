import { forwardRef, useState } from 'react';

import {
  GestureResponderEvent,
  Pressable,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';

import Icon from 'react-native-vector-icons/Ionicons';

interface IconButtonProps {
  name: string;
  color: string;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
  size: number;
  onPress: (event: GestureResponderEvent) => void;
}

export const IconButton = forwardRef<View, IconButtonProps>(
  ({ name, disabled = false, color, size, onPress, style }, ref) => {
    const [hovered, setHovered] = useState(false);

    return (
      <Pressable
        ref={ref}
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
  },
);

const styles = StyleSheet.create({
  icon: {
    cursor: 'pointer',
  },
});
