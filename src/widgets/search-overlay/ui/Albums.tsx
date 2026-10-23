import React, { useEffect, useMemo } from 'react';

import { StyleSheet, Text, View } from 'react-native';

import Icon from 'react-native-vector-icons/Ionicons';

import { useLoadTracksByAlbumId } from '@features/load-tracks';

import { TracksFlatList } from '@widgets/tracks-flat-list';

import { COLOR_TEXT_BASE } from '@shared/theme';
import { SearchItem, SearchItemTypes, Track } from '@shared/types';

import { Item } from './Item';

interface AlbumsProps {
  searchItems: SearchItem[];
  activeIndex: string;
  onClick: (
    item: {
      id: string;
      tracks: Track[];
    } | null,
  ) => void;
}

const AlbumsComponent = ({
  searchItems,
  activeIndex,
  onClick,
}: AlbumsProps) => {
  const { tracks, getLoadTracksByAlbumId } = useLoadTracksByAlbumId();

  const albums = useMemo(
    () =>
      searchItems
        .filter(item => item.type === SearchItemTypes.Album)
        .map(item => item.album),
    [searchItems],
  );

  const indexToScroll = useMemo(
    () => albums.findIndex(item => String(item.id) === activeIndex),
    [albums, activeIndex],
  );

  useEffect(() => {
    onClick(tracks);
  }, [tracks]);

  return (
    <View style={styles.wrapper}>
      <View style={styles.wrapperTitle}>
        <Icon name="albums-outline" size={20} color={COLOR_TEXT_BASE} />

        <Text style={styles.textTitle}>Альбомы</Text>
      </View>

      <TracksFlatList
        tracks={albums}
        indexToScroll={indexToScroll}
        renderItem={({ item }) => (
          <Item
            isActive={String(item.id) === activeIndex}
            cover={item?.coverUri}
            title={item.title}
            text={String(item.year)}
            onClick={() => getLoadTracksByAlbumId(item.id)}
          />
        )}
      />
    </View>
  );
};

export const Albums = React.memo(AlbumsComponent);

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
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
