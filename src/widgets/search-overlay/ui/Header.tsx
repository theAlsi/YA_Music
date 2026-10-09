import React from 'react';

import { Pressable, StyleSheet, Text, View } from 'react-native';

import { COLOR_ACTIVE, COLOR_TEXT_SECONDARY } from '@shared/theme';
import { IconButton } from '@shared/ui';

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
  return (
    <View style={styles.header}>
      <View style={styles.wrapperButton}>
        <IconButton
          name="chevron-back-outline"
          color={COLOR_ACTIVE}
          size={30}
          disabled={isDisabledBack}
          onPress={() => onClickChevron(false)}
        />

        <IconButton
          name="chevron-forward-outline"
          color={COLOR_ACTIVE}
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

const styles = StyleSheet.create({
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  press: {
    cursor: 'pointer',
  },
  text: {
    color: COLOR_TEXT_SECONDARY,
    fontSize: 20,
  },
  wrapperButton: {
    flexDirection: 'row',
    gap: 8,
  },
});
