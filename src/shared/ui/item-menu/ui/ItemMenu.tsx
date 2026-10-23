import React, { useState } from 'react';

import { Pressable, StyleSheet, Text, TextStyle } from 'react-native';

import IonIcon from 'react-native-vector-icons/Ionicons';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';

import { HoverChangedEvent, HoverTrackingView } from '@shared/native';
import { COLOR_ACCENT, COLOR_TEXT_SECONDARY } from '@shared/theme';

interface ItemMenuProps {
  id: string;
  iconName?: string;
  text: string;
  isChecked?: boolean;
  style?: TextStyle;
  collection?: 'ion' | 'material';
  onPress: (id: string) => void;
}

const IconCollection = {
  ion: IonIcon,
  material: MaterialIcon,
};

const ItemMenuComponent = ({
  id,
  iconName,
  text,
  isChecked = false,
  style: styleProp,
  collection = 'ion',
  onPress,
}: ItemMenuProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const Icon = IconCollection[collection];

  const handlePress = () => {
    if (!isChecked) onPress(id);
  };

  const handleMouseChange = (event: HoverChangedEvent) => {
    setIsHovered(event.nativeEvent.isHovering);
  };

  return (
    <HoverTrackingView onHoverChanged={handleMouseChange}>
      <Pressable
        onPress={handlePress}
        style={[styles.item, styleProp, isHovered && styles.hovered]}
      >
        {iconName && (
          <Icon
            name={iconName}
            size={20}
            color={styleProp?.color || COLOR_TEXT_SECONDARY}
          />
        )}

        <Text style={[styles.text, styleProp]}>{text}</Text>

        {isChecked && (
          <IonIcon
            name="checkmark-outline"
            size={20}
            color={styleProp?.color || COLOR_TEXT_SECONDARY}
          />
        )}
      </Pressable>
    </HoverTrackingView>
  );
};

export const ItemMenu = React.memo(ItemMenuComponent);

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    gap: 8,
    opacity: 0.8,
    cursor: 'pointer',
    padding: 8,
    borderRadius: 8,
    paddingRight: 24,
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  hovered: {
    opacity: 1,
    backgroundColor: COLOR_ACCENT,
  },
  text: {
    color: COLOR_TEXT_SECONDARY,
    fontSize: 14,
  },
});
