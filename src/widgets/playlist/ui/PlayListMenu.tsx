import React from 'react';

import { View } from 'react-native';

import { ItemMenu } from '@shared/ui';

import { useMenuStyles } from './PlayList.styles';

interface PlayListMenuProps {
  kind: number;
  onClickMenu: (menuId: string) => void;
}

const PlayListMenuComponent = ({ kind, onClickMenu }: PlayListMenuProps) => {
  const styles = useMenuStyles();

  const handleClickItem = (id: string) => {
    onClickMenu(id);
  };

  return (
    <View style={styles.content}>
      {kind > 1000 ? (
        <>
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
        </>
      ) : (
        <ItemMenu
          id="download-all"
          iconName="download-outline"
          text="Скачать весь плейлист"
          onPress={handleClickItem}
        />
      )}
    </View>
  );
};

export const PlayListMenu = React.memo(PlayListMenuComponent);
