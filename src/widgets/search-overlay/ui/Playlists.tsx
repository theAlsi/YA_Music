import React, { useEffect, useMemo } from 'react';

import { FlatList, StyleSheet, Text, View } from 'react-native';

import Icon from 'react-native-vector-icons/Ionicons';

import { useLoadTracksByPlaylistUuid } from '@features/load-tracks';

import { COLOR_TEXT_BASE } from '@shared/theme';
import { SearchItem, SearchItemTypes, Track } from '@shared/types';

import { Item } from './Item';

interface PlaylistsProps {
  searchItems: SearchItem[];
  onClick: (
    item: {
      id: string;
      tracks: Track[];
    } | null,
  ) => void;
}

const PlaylistsComponent = ({ searchItems, onClick }: PlaylistsProps) => {
  const { tracks, getLoadTracksByPlaylistUuid } = useLoadTracksByPlaylistUuid();

  useEffect(() => {
    onClick(tracks);
  }, [tracks]);

  const playlists = useMemo(
    () => searchItems.filter(item => item.type === SearchItemTypes.Playlist),
    [searchItems],
  );

  return (
    <View style={styles.wrapper}>
      <View style={styles.wrapperTitle}>
        <Icon name="list-outline" size={20} color={COLOR_TEXT_BASE} />

        <Text style={styles.textTitle}>Плейлисты</Text>
      </View>

      <FlatList
        contentContainerStyle={styles.list}
        data={playlists}
        keyExtractor={item => item.playlist.playlistUuid}
        renderItem={({ item }) => (
          <Item
            cover={item.playlist.cover?.uri || ''}
            title={item.playlist.title}
            text={String(item.playlist.description)}
            onClick={() =>
              getLoadTracksByPlaylistUuid(item.playlist.playlistUuid)
            }
          />
        )}
      />
    </View>
  );
};

export const Playlists = React.memo(PlaylistsComponent);

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    marginTop: 32,
  },
  wrapperTitle: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    paddingBottom: 16,
  },
  textTitle: {
    color: COLOR_TEXT_BASE,
    fontSize: 20,
  },
  list: {
    gap: 8,
  },
});
