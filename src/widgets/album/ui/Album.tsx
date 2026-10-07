import React, { useEffect, useRef } from 'react';

import { FlatList, StyleSheet, Text, View } from 'react-native';

import { useMusicStore } from '@entities/music';

import { useLoadAlbums } from '@features/load-albums';

import {
  BACKGROUND_BASE,
  BACKGROUND_SURFACE,
  COLOR_TEXT_SECONDARY,
  WIDTH_ALBUM_CARD,
} from '@shared/theme';
import { AlbumArtist } from '@shared/types';

import { AlbumItem } from './AlbumItem';

const AlbumComponent = () => {
  const { albums } = useLoadAlbums();

  const albumListRef = useRef<FlatList<AlbumArtist>>(null);

  const track = useMusicStore(s => s.currentTrack);

  useEffect(() => {
    if (track) {
      const trackAlbumIds = track.albums.map(item => item.id);
      const foundIndex = albums.findIndex(item =>
        trackAlbumIds.includes(item.id),
      );

      if (foundIndex >= 0)
        albumListRef.current?.scrollToIndex({
          index: foundIndex,
          animated: true,
          viewPosition: 1,
        });
    }
  }, [track, albums]);

  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>Альбомы</Text>

      <FlatList
        ref={albumListRef}
        horizontal
        data={albums}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <AlbumItem key={item.id} track={track} album={item} />
        )}
        contentContainerStyle={styles.wrapperList}
        showsHorizontalScrollIndicator={false}
        getItemLayout={(_data, index) => ({
          length: WIDTH_ALBUM_CARD,
          offset: WIDTH_ALBUM_CARD * index,
          index,
        })}
      />
    </View>
  );
};

export const Album = React.memo(AlbumComponent);

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: BACKGROUND_SURFACE,
    borderRadius: 16,
    padding: 16,
    gap: 8,
    experimental_backgroundImage: `linear-gradient(135deg, ${BACKGROUND_SURFACE}, ${BACKGROUND_BASE})`,
    flexDirection: 'column',
  },
  title: {
    color: COLOR_TEXT_SECONDARY,
    fontWeight: 'bold',
    fontSize: 16,
  },
  wrapperList: {
    gap: 16,
  },
});
