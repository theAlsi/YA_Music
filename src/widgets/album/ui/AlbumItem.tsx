import React, { useMemo } from 'react';

import { Image, StyleSheet, Text, View } from 'react-native';

import {
  ALBUM_SIZE,
  COLOR_TEXT_BASE,
  COLOR_TEXT_SECONDARY,
  RADIUS_PANEL,
} from '@shared/theme';
import { Album } from '@shared/types';

interface AlbumItemProps {
  album: Album;
}

const AlbumItemComponent = ({ album }: AlbumItemProps) => {
  const imageUrl = useMemo(
    () => `https://${album.ogImage.replace('%%', ALBUM_SIZE)}`,
    [album.ogImage],
  );

  const singleText = useMemo(
    () => (album.type === 'single' ? 'Сингл' : 'Подкаст'),
    [album.type],
  );

  const labels = useMemo(
    () => album.labels.map(label => label.name).join(', '),
    [album.labels],
  );

  return (
    <View style={styles.wrapper}>
      <View style={styles.wrapperAvatar}>
        <Image source={{ uri: imageUrl }} style={styles.avatar} />
      </View>

      <View style={styles.wrapperTitle}>
        <Text style={styles.single}>
          {singleText} {album.year}
        </Text>

        <Text style={styles.title}>{album.title}</Text>

        <Text style={styles.label}>Лейбл: {labels}</Text>
      </View>
    </View>
  );
};

export const AlbumItem = React.memo(AlbumItemComponent);

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    flexDirection: 'row',
    gap: 8,
    width: '100%',
  },
  wrapperAvatar: {
    borderRadius: RADIUS_PANEL,
    height: '100%',
    aspectRatio: 1 / 1,
    overflow: 'hidden',
    maxWidth: '35%',
  },
  wrapperTitle: {
    gap: 4,
    flex: 1,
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
    fontSize: 20,
    fontWeight: 'bold',
    width: '100%',
  },
  label: {
    color: COLOR_TEXT_SECONDARY,
    fontSize: 10,
  },
});
