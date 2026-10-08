import React, { useEffect, useMemo } from 'react';

import { FlatList, StyleSheet, Text, View } from 'react-native';

import Icon from 'react-native-vector-icons/Ionicons';

import { useLoadTracksByAlbumId } from '@features/load-tracks';

import { COLOR_TEXT_BASE } from '@shared/theme';
import { SearchItem, SearchItemTypes, Track } from '@shared/types';

import { Item } from './Item';

interface AlbumsProps {
  searchItems: SearchItem[];
  onClick: (
    item: {
      id: string;
      tracks: Track[];
    } | null,
  ) => void;
}

const AlbumsComponent = ({ searchItems, onClick }: AlbumsProps) => {
  const { tracks, getLoadTracksByAlbumId } = useLoadTracksByAlbumId();

  const albums = useMemo(
    () => searchItems.filter(item => item.type === SearchItemTypes.Album),
    [searchItems],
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

      <FlatList
        contentContainerStyle={styles.list}
        data={albums}
        keyExtractor={item => String(item.album.id)}
        renderItem={({ item }) => (
          <Item
            cover={item.album.coverUri}
            title={item.album.title}
            text={String(item.album.year)}
            onClick={() => getLoadTracksByAlbumId(item.album.id)}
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
  list: {
    gap: 8,
  },
});
