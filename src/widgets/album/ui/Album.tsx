import React, { useEffect, useRef } from 'react';

import { FlatList, Text, View } from 'react-native';

import { useMusicStore } from '@entities/music';

import { useLoadAlbums } from '@features/load-albums';

import { useTheme } from '@shared/theme';
import { AlbumArtist } from '@shared/types';

import { useStyles } from './Album.styles';
import { AlbumItem } from './AlbumItem';

const AlbumComponent = () => {
  const styles = useStyles();
  const { size } = useTheme();

  const { albums } = useLoadAlbums();

  const albumListRef = useRef<FlatList<AlbumArtist>>(null);

  const track = useMusicStore(s => s.playingTrack);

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
          length: size.width_album_card,
          offset: size.width_album_card * index,
          index,
        })}
      />
    </View>
  );
};

export const Album = React.memo(AlbumComponent);
