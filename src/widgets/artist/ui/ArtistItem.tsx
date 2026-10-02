import React, { useMemo } from 'react';

import { Image, StyleSheet, Text, View } from 'react-native';

import {
  ALBUM_SIZE,
  BACKGROUND_SURFACE,
  COLOR_TEXT_BASE,
  LINEAR_GRADIENT,
  RADIUS_PANEL,
} from '@shared/theme';
import { Artist } from '@shared/types';

interface ArtistItemProps {
  artist: Artist;
}

const ArtistItemComponent = ({ artist }: ArtistItemProps) => {
  const imageUrl = useMemo(
    () => `https://${artist?.cover?.uri?.replace('%%', ALBUM_SIZE)}`,
    [artist?.cover?.uri],
  );

  return (
    <View style={styles.wrapper}>
      <Image
        source={{ uri: imageUrl }}
        style={styles.avatar}
        resizeMode="cover"
      />

      <View style={styles.wrapperName}>
        <Text style={styles.name}>{artist.name}</Text>
      </View>
    </View>
  );
};

export const ArtistItem = React.memo(ArtistItemComponent);

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  wrapperName: {
    position: 'absolute',
    backgroundColor: BACKGROUND_SURFACE,
    top: 8,
    left: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: RADIUS_PANEL,
    experimental_backgroundImage: LINEAR_GRADIENT,
  },
  name: {
    color: COLOR_TEXT_BASE,
    fontSize: 12,
    fontWeight: 'bold',
  },
});
