import React, { useEffect, useMemo } from 'react';

import { Text, View } from 'react-native';

import Icon from 'react-native-vector-icons/Ionicons';

import { useLoadTracksByPlaylistUuid } from '@features/load-tracks';

import { TracksFlatList } from '@widgets/tracks-flat-list';

import { useTheme } from '@shared/theme';
import { SearchItem, SearchItemTypes, Track } from '@shared/types';

import { Item } from './Item';
import { usePlaylistStyles } from './SearchOverlay.styles';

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
  const styles = usePlaylistStyles();
  const { colors } = useTheme();

  const { tracks, getLoadTracksByPlaylistUuid, onDownloadPlaylistByUuid } =
    useLoadTracksByPlaylistUuid();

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
        <Icon name="list-outline" size={20} color={colors.text_base} />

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
            onDownLoad={() => onDownloadPlaylistByUuid(item.playlistUuid)}
          />
        )}
      />
    </View>
  );
};

export const Playlists = React.memo(PlaylistsComponent);
