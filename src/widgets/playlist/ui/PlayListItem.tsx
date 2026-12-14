import { useMemo } from 'react';

import {
  GestureResponderEvent,
  Image,
  Pressable,
  Text,
  TextInput,
  View,
} from 'react-native';

import { useLoadTracksByPlaylistUuid } from '@features/load-tracks';
import { PlayListItemsProps, useEditPlaylist } from '@features/playlists';

import { useAnchorOverlay } from '@shared/lib';
import { useTheme } from '@shared/theme';
import { IconButton } from '@shared/ui';

import { useItemStyles } from './PlayList.styles';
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
  const styles = useItemStyles();
  const { colors, size } = useTheme();

  const { ref, open } = useAnchorOverlay();

  const {
    textTitle,
    isEditTitle,
    setIsEditTitle,
    setTextTitle,
    onEndEditingText,
    onDelete,
  } = useEditPlaylist(playlist, onLoadPlaylists);

  const { onDownloadPlaylistByUuid } = useLoadTracksByPlaylistUuid();

  const image = useMemo(
    () => `https://${playlist?.ogImage?.replace('%%', size.avatar)}`,
    [playlist?.ogImage],
  );

  const isActive = useMemo(
    () => currentPlaylistIndex === String(playlist.id),
    [currentPlaylistIndex],
  );

  const activeStyle = {
    ...styles.wrapperItem,
    borderColor: isActive ? colors.color_active : colors.button,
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
      case 'download-all': {
        onDownloadPlaylistByUuid(playlist.id);

        break;
      }
    }

    close();
  };

  const handleContextMenu = (event: GestureResponderEvent, kind: number) => {
    event.stopPropagation();

    open(
      ({ close }) => (
        <PlayListMenu
          kind={kind}
          onClickMenu={menuId => handleClickMenu(menuId, close)}
        />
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

          <IconButton
            ref={ref}
            style={styles.contextMenu}
            name="ellipsis-horizontal"
            color={colors.text_secondary}
            size={20}
            onPress={e => handleContextMenu(e, playlist.kind)}
          />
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
