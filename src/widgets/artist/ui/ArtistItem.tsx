import React, { useMemo } from 'react';

import { Image, Text, View } from 'react-native';

import { useTheme } from '@shared/theme';
import { Artist } from '@shared/types';

import { useArtistItemStyles } from './Artists.styles';

interface ArtistItemProps {
  artist: Artist;
}

const ArtistItemComponent = ({ artist }: ArtistItemProps) => {
  const styles = useArtistItemStyles();
  const { size } = useTheme();

  const imageUrl = useMemo(
    () => `https://${artist?.cover?.uri?.replace('%%', size.album)}`,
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
