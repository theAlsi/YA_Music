import { useMemo } from 'react';

import { Image, StyleSheet, Text, View } from 'react-native';

import { Track } from '@shared/types';

import { DEFAULT_SIZE_AVATAR } from '../config';

interface TrackSmallProps {
  track: Track | null;
  isOneLineTitle?: boolean;
}

export function TrackSmall({ track, isOneLineTitle = true }: TrackSmallProps) {
  const avatar = useMemo(
    () => `https://${track?.coverUri?.replace('%%', DEFAULT_SIZE_AVATAR)}`,
    [track?.coverUri],
  );

  const titleProps = isOneLineTitle
    ? ({
        numberOfLines: 1,
        ellipsizeMode: 'tail' as const,
      } as const)
    : {};

  return (
    <View style={styles.wrapperInform}>
      <View style={styles.wrapperAvatar}>
        <Image source={{ uri: avatar }} style={styles.avatar} />
      </View>

      <View style={styles.wrapperText}>
        <Text style={styles.text} {...titleProps}>
          {track?.title}
        </Text>

        <Text style={styles.textArtist}>{track?.artists?.[0]?.name}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapperInform: {
    flexDirection: 'row',
    gap: 10,
    flex: 1,
  },
  wrapperAvatar: {
    borderRadius: 4,
    height: '100%',
    aspectRatio: 1 / 1,
    overflow: 'hidden',
  },
  wrapperText: {
    justifyContent: 'flex-start',
    flex: 1,
    overflow: 'hidden',
    gap: 4,
  },
  text: {
    color: '#fff',
    fontSize: 12,
  },
  textArtist: {
    color: '#898989',
    fontSize: 12,
  },
  avatar: {
    height: '100%',
    aspectRatio: 1 / 1,
  },
});
