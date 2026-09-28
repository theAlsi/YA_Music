import { useMemo } from 'react';

import { Image, StyleSheet, Text, View } from 'react-native';

import {
  COLOR_BUTTON,
  COLOR_TEXT_BASE,
  COLOR_TEXT_SECONDARY,
  RADIUS_PANEL,
} from '@shared/theme';
import { DEFAULT_SIZE_AVATAR } from '@shared/ui/track-small/config';

import { PlayListItemsProps } from '../types';

interface PlayListItemProps {
  playlist: PlayListItemsProps;
}

export function PlayListItem({ playlist }: PlayListItemProps) {
  const image = useMemo(
    () => `https://${playlist?.ogImage?.replace('%%', DEFAULT_SIZE_AVATAR)}`,
    [playlist?.ogImage],
  );

  return playlist.id !== 0 ? (
    <View style={styles.wrapperItem}>
      <View style={styles.wrapperImage}>
        <Image source={{ uri: image }} style={styles.image} />
      </View>

      <View style={styles.wrapperText}>
        <Text style={styles.textTitle}>{playlist.title}</Text>

        <Text style={styles.textCount}>{playlist.countTracks} треков</Text>
      </View>
    </View>
  ) : (
    <View style={styles.wrapperAdd}>
      <Text style={styles.textPlus}>+</Text>

      <Text style={styles.textNew}>{playlist.title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapperItem: {
    backgroundColor: COLOR_BUTTON,
    flexDirection: 'row',
    borderRadius: RADIUS_PANEL,
    marginHorizontal: 4,
    alignItems: 'center',
    padding: 8,
    gap: 16,
    cursor: 'pointer',
  },
  wrapperImage: {
    height: '100%',
    aspectRatio: 1 / 1,
    borderRadius: RADIUS_PANEL,
    overflow: 'hidden',
  },
  wrapperText: {
    gap: 8,
  },
  image: {
    height: '100%',
    aspectRatio: 1 / 1,
  },
  textTitle: {
    color: COLOR_TEXT_BASE,
  },
  textCount: {
    color: COLOR_TEXT_SECONDARY,
    fontSize: 10,
  },
  wrapperAdd: {
    borderWidth: 2,
    borderRadius: RADIUS_PANEL,
    borderStyle: 'dashed',
    borderColor: COLOR_BUTTON,
    marginHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    cursor: 'pointer',
  },
  textNew: {
    color: COLOR_TEXT_SECONDARY,
  },
  textPlus: {
    fontSize: 32,
    color: COLOR_TEXT_SECONDARY,
  },
});
