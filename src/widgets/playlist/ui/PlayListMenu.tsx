import React from 'react';

import { StyleSheet, View } from 'react-native';

import { ItemMenu } from '@shared/ui';

interface PlayListMenuProps {
  onClickMenu: (menuId: string) => void;
}

const PlayListMenuComponent = ({ onClickMenu }: PlayListMenuProps) => {
  const handleClickItem = (id: string) => {
    onClickMenu(id);
  };

  return (
    <View style={styles.content}>
      <ItemMenu
        id="edit-title"
        iconName="newspaper-outline"
        text="Изменить заголовок"
        onPress={handleClickItem}
      />

      <ItemMenu
        id="edit-cover"
        iconName="image-outline"
        text="Изменить обложку"
        onPress={handleClickItem}
      />

      <ItemMenu
        id="delete"
        iconName="trash-outline"
        text="Удалить плейлист"
        onPress={handleClickItem}
      />
    </View>
  );
};

export const PlayListMenu = React.memo(PlayListMenuComponent);

const styles = StyleSheet.create({
  content: {
    padding: 8,
    flexDirection: 'column',
    gap: 8,
  },
});
