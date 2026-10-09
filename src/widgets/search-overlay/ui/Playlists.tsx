import React, { useEffect, useMemo } from 'react';

import { StyleSheet, Text, View } from 'react-native';

import Icon from 'react-native-vector-icons/Ionicons';

import { useLoadTracksByPlaylistUuid } from '@features/load-tracks';

import { TracksFlatList } from '@widgets/tracks-flat-list';

import { COLOR_TEXT_BASE } from '@shared/theme';
import { SearchItem, SearchItemTypes, Track } from '@shared/types';

import { Item } from './Item';

interface PlaylistsProps {
  searchItems: SearchItem[];
  activeIndex: string;
  onClick: (
    item: {
      id: string;
      tracks: Track[];
    } | null,
  ) => void;
}

const PlaylistsComponent = ({
  searchItems,
  activeIndex,
  onClick,
}: PlaylistsProps) => {
  const { tracks, getLoadTracksByPlaylistUuid } = useLoadTracksByPlaylistUuid();

  useEffect(() => {
    onClick(tracks);
  }, [tracks]);

  const playlists = useMemo(
    () =>
      searchItems
        .filter(item => item.type === SearchItemTypes.Playlist)
        .map(item => item.playlist),
    [searchItems],
  );

  const indexToScroll = useMemo(
    () => playlists.findIndex(item => item.playlistUuid === activeIndex),
    [playlists, activeIndex],
  );

  return (
    <View style={styles.wrapper}>
      <View style={styles.wrapperTitle}>
        <Icon name="list-outline" size={20} color={COLOR_TEXT_BASE} />

        <Text style={styles.textTitle}>Плейлисты</Text>
      </View>

      <TracksFlatList
        tracks={playlists}
        indexToScroll={indexToScroll}
        keyIndex="playlistUuid"
        renderItem={({ item }) => (
          <Item
            isActive={item.playlistUuid === activeIndex}
            cover={item.cover?.uri || ''}
            title={item.title}
            text={String(item.description)}
            onClick={() => getLoadTracksByPlaylistUuid(item.playlistUuid)}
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
});
