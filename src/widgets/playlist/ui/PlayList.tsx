import { useMemo } from 'react';

import { FlatList, StyleSheet, View } from 'react-native';

import { PlayListItemsProps } from '@features/playlists';

import { BACKGROUND_SURFACE } from '@shared/theme';
import { Playlist } from '@shared/types';

import { PlayListItem } from './PlayListItem';

interface PlayListProps {
  playlists: Playlist[];
  currentPlaylistIndex: string | null;

  onLoadPlaylist: (playListId: string) => void;
  onLoadPlaylists: () => Promise<void>;
}

export function PlayList({
  playlists,
  currentPlaylistIndex,
  onLoadPlaylist,
  onLoadPlaylists,
}: PlayListProps) {
  const playlistsItem = useMemo(() => {
    const items = playlists.map<PlayListItemsProps>(list => ({
      id: list.playlistUuid,
      title: list.title,
      countTracks: list?.tracks?.length ?? 0,
      ogImage: list?.ogImage,
      kind: list.kind,
    }));

    return [...items, { id: '0', title: 'Создать плейлист', kind: 0 }];
  }, [playlists]);

  return (
    <View style={styles.playlist}>
      <FlatList
        horizontal
        data={playlistsItem}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <PlayListItem
            playlist={item}
            currentPlaylistIndex={currentPlaylistIndex}
            onClickPlaylist={onLoadPlaylist}
            onLoadPlaylists={onLoadPlaylists}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  playlist: {
    backgroundColor: BACKGROUND_SURFACE,
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 12,
    height: 130,
    flexDirection: 'row',
  },
});
