import React from 'react';

import { FlatList, StyleSheet, Text, View } from 'react-native';

import { useUpgradePlaylist } from '@features/playlists';

import { COLOR_TEXT_BASE, COLOR_TEXT_SECONDARY } from '@shared/theme';
import { Track } from '@shared/types';
import { ItemMenu } from '@shared/ui';

interface TrackListItemMenuProps {
  track: Track;
  onClose: () => void;
}

const TrackListItemMenuComponent = ({
  track,
  onClose,
}: TrackListItemMenuProps) => {
  const {
    playlists,
    downloadTrack,
    addTrackToPlaylist,
    createPlaylistWithTrack,
  } = useUpgradePlaylist();

  const handleDownload = async () => {
    await downloadTrack(track);

    onClose();
  };

  const handleAddToPlaylist = async (playlistUuid: string) => {
    await addTrackToPlaylist(playlistUuid, track);

    onClose();
  };

  const handleCreatePlaylist = async () => {
    await createPlaylistWithTrack(track);

    onClose();
  };

  return (
    <View style={styles.content}>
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

      <View>
        <FlatList
          data={playlists}
          renderItem={({ item }) => (
            <ItemMenu
              id={item.playlistUuid}
              text={item.title}
              onPress={handleAddToPlaylist}
            />
          )}
        />
      </View>
    </View>
  );
};

export const TrackListItemMenu = React.memo(TrackListItemMenuComponent);

const styles = StyleSheet.create({
  content: {
    padding: 8,
    flexDirection: 'column',
    gap: 8,
  },
  playlist: {
    color: COLOR_TEXT_BASE,
    borderTopWidth: 1,
    borderTopColor: COLOR_TEXT_SECONDARY,
    paddingTop: 18,
    paddingLeft: 8,
    fontSize: 14,
  },
});
