import React, { useMemo } from 'react';

import { Image, Text, View } from 'react-native';

import { formatYear } from '@shared/lib';
import { useTheme } from '@shared/theme';
import { AlbumArtist, Track } from '@shared/types';

import { useStyles } from './AlbumItem.styles';

interface AlbumItemProps {
  album: AlbumArtist;
  track: Track | null;
}

const AlbumItemComponent = ({ album, track }: AlbumItemProps) => {
  const styles = useStyles();
  const { colors, size } = useTheme();

  const imageUrl = useMemo(
    () =>
      album.cover?.uri
        ? `https://${album.cover?.uri?.replace('%%', size.album)}`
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
    backgroundColor: isPlaying ? colors.color_accent : colors.bg_surface_2,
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
