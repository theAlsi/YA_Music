import React, { useMemo } from 'react';

import { Image, StyleSheet, Text, View } from 'react-native';

import { formatYear } from '@shared/lib';
import {
  ALBUM_SIZE,
  BACKGROUND_SURFACE_2,
  COLOR_ACCENT,
  COLOR_TEXT_BASE,
  COLOR_TEXT_SECONDARY,
  HEIGHT_ALBUM_CARD,
  RADIUS_PANEL,
  WIDTH_ALBUM_CARD,
} from '@shared/theme';
import { AlbumArtist, Track } from '@shared/types';

interface AlbumItemProps {
  album: AlbumArtist;
  track: Track | null;
}

const AlbumItemComponent = ({ album, track }: AlbumItemProps) => {
  const imageUrl = useMemo(
    () =>
      album.cover?.uri
        ? `https://${album.cover?.uri?.replace('%%', ALBUM_SIZE)}`
        : null,
    [album.cover?.uri],
  );

  const singleText = useMemo(
    () => (album.albumType === 'single' ? 'Сингл' : 'Подкаст'),
    [album.albumType],
  );

  const isPlaying = useMemo(() => {
    if (!track || !album) return false;

    const trackIds = track.albums.map(item => item.id);

    return trackIds.includes(album.id);
  }, [track, album]);

  const styleWrapper = {
    ...styles.wrapper,
    backgroundColor: isPlaying ? COLOR_ACCENT : BACKGROUND_SURFACE_2,
  };

  return (
    <View style={styleWrapper}>
      {isPlaying && <View pointerEvents="none" style={styles.glow} />}

      <View style={styles.wrapperAvatar}>
        {imageUrl && <Image source={{ uri: imageUrl }} style={styles.avatar} />}
      </View>

      <View style={styles.wrapperTitle}>
        <Text style={styles.title} numberOfLines={1}>
          {album.title}
        </Text>

        {/* <Text style={styles.label}>Лейбл: {labels}</Text> */}

        <Text style={styles.single}>
          {singleText} {album.releaseDate && formatYear(album.releaseDate)}
        </Text>
      </View>
    </View>
  );
};

export const AlbumItem = React.memo(AlbumItemComponent);

const styles = StyleSheet.create({
  glow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 16,

    boxShadow: '0px 0px 18px rgba(99, 102, 241, 0.35)',
  },
  wrapper: {
    borderRadius: RADIUS_PANEL,
    flexDirection: 'column',
    width: WIDTH_ALBUM_CARD,
    height: HEIGHT_ALBUM_CARD,
    backgroundColor: BACKGROUND_SURFACE_2,
    flex: 1,
    marginVertical: 10,
  },
  wrapperAvatar: {
    width: '100%',
    aspectRatio: 1 / 1,
    overflow: 'hidden',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  wrapperTitle: {
    gap: 4,
    flex: 1,
    padding: 8,
  },
  avatar: {
    height: '100%',
    aspectRatio: 1 / 1,
  },
  single: {
    color: COLOR_TEXT_SECONDARY,
    fontSize: 10,
  },
  title: {
    color: COLOR_TEXT_BASE,
    fontSize: 12,
    fontWeight: 'bold',
    width: '100%',
  },
  label: {
    color: COLOR_TEXT_SECONDARY,
    fontSize: 10,
  },
});
