import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { useMusicStore } from '@entities/music';

import { BACKGROUND_SURFACE, COLOR_TEXT_SECONDARY } from '@shared/theme';

import { AlbumItem } from './AlbumItem';

interface AlbumProps {
  width: number;
}

const AlbumComponent = ({ width }: AlbumProps) => {
  const track = useMusicStore(s => s.currentTrack);

  const styleWrapper = {
    ...styles.wrapper,
    width,
  };

  return (
    <View style={styleWrapper}>
      <Text style={styles.title}>Альбомы</Text>

      {track &&
        track.albums.map(album => <AlbumItem key={album.id} album={album} />)}
    </View>
  );
};

export const Album = React.memo(AlbumComponent);

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: BACKGROUND_SURFACE,
    borderRadius: 16,
    flexWrap: 'wrap',
    padding: 16,
    gap: 8,
  },
  title: {
    color: COLOR_TEXT_SECONDARY,
    fontWeight: 'bold',
    fontSize: 16,
  },
});
