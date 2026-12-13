import React from 'react';

import { Pressable, Text, View } from 'react-native';

import { useTheme } from '@shared/theme';
import { IconButton } from '@shared/ui';

import { useHeaderStyles } from './SearchOverlay.styles';

interface HeaderProps {
  isDisabledBack: boolean;
  isDisabledForward: boolean;
  onClickChevron: (isForward: boolean) => void;
  onClose: () => void;
}

const HeaderComponent = ({
  isDisabledBack,
  isDisabledForward,
  onClose,
  onClickChevron,
}: HeaderProps) => {
  const styles = useHeaderStyles();
  const { colors } = useTheme();

  return (
    <View style={styles.header}>
      <View style={styles.wrapperButton}>
        <IconButton
          name="chevron-back-outline"
          color={colors.color_active}
          size={30}
          disabled={isDisabledBack}
          onPress={() => onClickChevron(false)}
        />

        <IconButton
          name="chevron-forward-outline"
          color={colors.color_active}
          size={30}
          disabled={isDisabledForward}
          onPress={() => onClickChevron(true)}
        />
      </View>

      <Pressable style={styles.press} onPress={onClose}>
        <Text style={styles.text}>Закрыть</Text>
      </Pressable>
    </View>
  );
};

export const Header = React.memo(HeaderComponent);
