import { useMemo } from 'react';

import {
  GestureResponderEvent,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { PlayListItemsProps, useEditPlaylist } from '@features/playlists';

import { useAnchorOverlay } from '@shared/lib';
import {
  BACKGROUND_SURFACE_2,
  COLOR_ACTIVE,
  COLOR_BUTTON,
  COLOR_TEXT_BASE,
  COLOR_TEXT_SECONDARY,
  RADIUS_PANEL,
} from '@shared/theme';
import { IconButton } from '@shared/ui';
import { DEFAULT_SIZE_AVATAR } from '@shared/ui/track-small/config';

import { PlayListMenu } from './PlayListMenu';

interface PlayListItemProps {
  playlist: PlayListItemsProps;
  currentPlaylistIndex: string | null;
  onClickPlaylist?: (playlistId: string) => void;
  onLoadPlaylists: () => Promise<void>;
}

export function PlayListItem({
  playlist,
  currentPlaylistIndex,
  onClickPlaylist,
  onLoadPlaylists,
}: PlayListItemProps) {
  const { ref, open } = useAnchorOverlay();

  const {
    textTitle,
    isEditTitle,
    setIsEditTitle,
    setTextTitle,
    onEndEditingText,
    onDelete,
  } = useEditPlaylist(playlist, onLoadPlaylists);

  const image = useMemo(
    () => `https://${playlist?.ogImage?.replace('%%', DEFAULT_SIZE_AVATAR)}`,
    [playlist?.ogImage],
  );

  const isActive = useMemo(
    () => currentPlaylistIndex === String(playlist.id),
    [currentPlaylistIndex],
  );

  const activeStyle = {
    ...styles.wrapperItem,
    borderColor: isActive ? COLOR_ACTIVE : COLOR_BUTTON,
  };

  const handleClickPlaylist = () => {
    onClickPlaylist?.(playlist.id);
  };

  const handleClickMenu = (menuId: string, close: () => void) => {
    switch (menuId) {
      case 'edit-title': {
        setIsEditTitle(true);

        break;
      }
      case 'delete': {
        onDelete();

        break;
      }
    }

    close();
  };

  const handleContextMenu = (event: GestureResponderEvent) => {
    event.stopPropagation();

    open(
      ({ close }) => (
        <PlayListMenu onClickMenu={menuId => handleClickMenu(menuId, close)} />
      ),
      {
        placement: 'bottom-start',
        closeOnOutsidePress: true,
      },
    );
  };

  return (
    <Pressable onPress={handleClickPlaylist}>
      {playlist.id !== '0' ? (
        <View style={activeStyle}>
          <View style={styles.wrapperImage}>
            <Image source={{ uri: image }} style={styles.image} />
          </View>

          <View style={styles.wrapperText}>
            {isEditTitle ? (
              <TextInput
                style={styles.inputTitle}
                value={textTitle}
                numberOfLines={1}
                onChangeText={setTextTitle}
                onEndEditing={onEndEditingText}
              />
            ) : (
              <Text style={styles.textTitle}>{textTitle}</Text>
            )}

            <Text style={styles.textCount}>{playlist.countTracks} треков</Text>
          </View>

          {playlist.kind > 100 && (
            <IconButton
              ref={ref}
              style={styles.contextMenu}
              name="ellipsis-horizontal"
              color={COLOR_TEXT_SECONDARY}
              size={20}
              onPress={handleContextMenu}
            />
          )}
        </View>
      ) : (
        <View style={styles.wrapperNew}>
          <Text style={styles.textPlus}>+</Text>

          <Text style={styles.textNew}>{playlist.title}</Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapperItem: {
    backgroundColor: COLOR_BUTTON,
    flexDirection: 'row',
    borderRadius: RADIUS_PANEL,
    marginHorizontal: 4,
    alignItems: 'center',
    padding: 8,
    gap: 16,
    cursor: 'pointer',
    borderWidth: 3,
  },
  wrapperImage: {
    height: '100%',
    aspectRatio: 1 / 1,
    borderRadius: RADIUS_PANEL,
    overflow: 'hidden',
  },
  wrapperText: {
    gap: 8,
  },
  image: {
    height: '100%',
    aspectRatio: 1 / 1,
  },
  textTitle: {
    color: COLOR_TEXT_BASE,
  },
  textCount: {
    color: COLOR_TEXT_SECONDARY,
    fontSize: 10,
  },
  wrapperNew: {
    borderWidth: 2,
    borderRadius: RADIUS_PANEL,
    borderStyle: 'dashed',
    borderColor: COLOR_BUTTON,
    marginHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    cursor: 'pointer',
    height: '100%',
  },
  textNew: {
    color: COLOR_TEXT_SECONDARY,
  },
  textPlus: {
    fontSize: 32,
    color: COLOR_TEXT_SECONDARY,
  },
  contextMenu: {
    position: 'absolute',
    top: 0,
    right: 8,
  },
  inputTitle: {
    backgroundColor: BACKGROUND_SURFACE_2,
    fontSize: 12,
    padding: 4,
    width: 120,
    alignItems: 'center',
    borderRadius: 4,
  },
});
