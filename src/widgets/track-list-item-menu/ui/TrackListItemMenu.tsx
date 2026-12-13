import React, { useMemo } from 'react';

import { FlatList, Text, View } from 'react-native';

import { useUpgradePlaylist } from '@features/playlists';

import { Playlist, Track } from '@shared/types';
import { ItemMenu } from '@shared/ui';

import { useStyles } from './TrackListItemMenu.styles';

interface TrackListItemMenuProps {
  track: Track;
  onClose: () => void;
}

const TrackListItemMenuComponent = ({
  track,
  onClose,
}: TrackListItemMenuProps) => {
  const styles = useStyles();

  const {
    playlists,
    isDeleteTrackFromPlaylist,
    downloadTrack,
    upgradePlaylistByTrack,
    createPlaylistWithTrack,
    hasCurrentTrackInTrackQueue,
    updateQueueTrack,
    onMyWave,
  } = useUpgradePlaylist();

  const playlistIdsByTrack = useMemo(() => {
    const isTrack = (playlist: Playlist) =>
      playlist.tracks.some(item => item.track?.id === track.id);

    return playlists.filter(isTrack).map(playlist => playlist.playlistUuid);
  }, [track, playlists]);

  const isAddQueue = useMemo(() => hasCurrentTrackInTrackQueue(track), [track]);

  const handleDownload = async () => {
    await downloadTrack(track);

    onClose();
  };

  const handleAddToPlaylist = async (playlistUuid: string) => {
    await upgradePlaylistByTrack(track, playlistUuid);

    onClose();
  };

  const handleCreatePlaylist = async () => {
    await createPlaylistWithTrack(track);

    onClose();
  };

  const deleteFromPlaylist = async () => {
    await upgradePlaylistByTrack(track);

    onClose();
  };

  const handleAddQueue = (menuId: string) => {
    updateQueueTrack(track, menuId === 'remove-queue');

    onClose();
  };

  const handleMyWave = (idMenu: string) => {
    const stationId =
      idMenu === 'my-wave-track'
        ? `track:${track.id}`
        : `artist:${track.artists[0].id}`;

    onMyWave(stationId);

    onClose();
  };

  return (
    <View style={styles.content}>
      {!isAddQueue && (
        <ItemMenu
          collection="material"
          id="add-queue"
          iconName="playlist-add"
          text="Добавить в очередь"
          onPress={handleAddQueue}
        />
      )}

      {isAddQueue && (
        <ItemMenu
          collection="material"
          id="remove-queue"
          iconName="playlist-remove"
          text="Удалить из очереди"
          onPress={handleAddQueue}
        />
      )}

      <ItemMenu
        id="my-wave-track"
        iconName="musical-note-outline"
        text="Моя волна по треку"
        onPress={handleMyWave}
      />

      <ItemMenu
        id="my-wave-artist"
        iconName="musical-note-outline"
        text="Моя волна по исполнителю"
        onPress={handleMyWave}
      />

      <ItemMenu
        id="download"
        iconName="download-outline"
        text="Скачать трек"
        onPress={handleDownload}
      />

      <Text style={styles.playlist}>Плейлисты</Text>

      <ItemMenu
        id="add-playlist"
        iconName="add-outline"
        text="Создать плейлист"
        onPress={handleCreatePlaylist}
      />

      <View style={[playlists.length > 6 && styles.wrapperPlaylist]}>
        <FlatList
          data={playlists}
          renderItem={({ item }) => (
            <ItemMenu
              id={item.playlistUuid}
              text={item.title}
              isChecked={playlistIdsByTrack.includes(item.playlistUuid)}
              onPress={handleAddToPlaylist}
            />
          )}
        />
      </View>

      {isDeleteTrackFromPlaylist && (
        <View>
          <View style={styles.separator} />

          <ItemMenu
            id="delete-playlist"
            iconName="trash-outline"
            text="Удалить из плейлиста"
            style={styles.danger}
            onPress={deleteFromPlaylist}
          />
        </View>
      )}
    </View>
  );
};

export const TrackListItemMenu = React.memo(TrackListItemMenuComponent);
