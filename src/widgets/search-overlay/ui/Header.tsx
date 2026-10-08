import React from 'react';

import { Pressable, StyleSheet, Text, View } from 'react-native';

import { COLOR_TEXT_SECONDARY } from '@shared/theme';

interface HeaderProps {
  onClose: () => void;
}

const HeaderComponent = ({ onClose }: HeaderProps) => {
  return (
    <View style={styles.header}>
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
    justifyContent: 'flex-end',
    paddingHorizontal: 16,
  },
  press: {
    cursor: 'pointer',
  },
  text: {
    color: COLOR_TEXT_SECONDARY,
  },
});
