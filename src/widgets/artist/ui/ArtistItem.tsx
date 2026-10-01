import React, { useMemo } from 'react';

import { Image, StyleSheet, Text, View } from 'react-native';

import { ALBUM_SIZE, COLOR_TEXT_BASE, RADIUS_PANEL } from '@shared/theme';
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
      <Text style={styles.name}>{artist.name}</Text>

      <View style={styles.wrapperAvatar}>
        <Image
          source={{ uri: imageUrl }}
          style={styles.avatar}
          resizeMode="contain"
        />
      </View>
    </View>
  );
};

export const ArtistItem = React.memo(ArtistItemComponent);

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    flexDirection: 'column',
    gap: 8,
    borderWidth: 1,
  },
  wrapperAvatar: {
    borderRadius: RADIUS_PANEL,
    // width: '100%',
    // height: '100%',
    // aspectRatio: 1 / 1,
    overflow: 'hidden',
    flex: 1,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  name: {
    color: COLOR_TEXT_BASE,
    fontSize: 20,
    fontWeight: 'bold',
  },
});
