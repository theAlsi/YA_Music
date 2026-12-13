import React, { useState } from 'react';

import { Pressable, Text, TextStyle } from 'react-native';

import IonIcon from 'react-native-vector-icons/Ionicons';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';

import { HoverChangedEvent, HoverTrackingView } from '@shared/native';
import { useTheme } from '@shared/theme';

import { useStyles } from './ItemMenu.styles';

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
  const styles = useStyles();
  const { colors } = useTheme();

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
            color={styleProp?.color || colors.text_secondary}
          />
        )}

        <Text style={[styles.text, styleProp]}>{text}</Text>

        {isChecked && (
          <IonIcon
            name="checkmark-outline"
            size={20}
            color={styleProp?.color || colors.text_secondary}
          />
        )}
      </Pressable>
    </HoverTrackingView>
  );
};

export const ItemMenu = React.memo(ItemMenuComponent);
