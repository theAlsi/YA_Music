import { useMemo, useState } from 'react';

import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import Animated from 'react-native-reanimated';

import { useSelectTrack } from '@features/select-track';

import { formatDuration } from '@shared/lib';
import { Track } from '@shared/types';


interface PlayListItemProps {
  track?: Track;
}

export function PlayListItem({ track }: PlayListItemProps) {
  const [isHovered, setIsHovered] = useState(false);

  const { currentTrackId, selectTrack } = useSelectTrack();

  const size = '400x400';
  const avatar = `https://${track?.coverUri?.replace('%%', size)}`;

  const isActive = useMemo(
    () => track?.id === String(currentTrackId),
    [track?.id, currentTrackId],
  );

  const containerStyle = {
    ...styles.playlistItem,
    backgroundColor:
      isHovered || isActive ? 'rgba(255,255,255,0.08)' : 'inherit',
    cursor: 'pointer',
  };

  const handleClickTrack = () => {
    if (!track?.id) return;

    selectTrack(Number(track.id));
  };

  return (
    <Pressable onPress={handleClickTrack}>
      <Animated.View
        style={containerStyle}
        {...({
          onMouseEnter: () => setIsHovered(true),
          onMouseLeave: () => setIsHovered(false),
        } as any)}
      >
        <View style={styles.wrapperInform}>
          <View style={styles.wrapperAvatar}>
            <Image source={{ uri: avatar }} style={styles.avatar} />
          </View>

          <View style={styles.wrapperText}>
            <Text style={styles.text} numberOfLines={1} ellipsizeMode="tail">
              {track?.title}
            </Text>

            <Text style={styles.textArtist}>{track?.artists[0].name}</Text>
          </View>
        </View>

        <View>
          <Text>{formatDuration(track?.durationMs)}</Text>
        </View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  playlistItem: {
    flexDirection: 'row',
    height: 56,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 16,
    width: '100%',
    alignItems: 'center',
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
  wrapperInform: {
    flexDirection: 'row',
    gap: 10,
    flex: 1,
    marginRight: 16,
  },
  wrapperAvatar: {
    borderRadius: 4,
    overflow: 'hidden',
    height: '100%',
    aspectRatio: 1 / 1,
  },
  wrapperText: {
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingVertical: 4,
    flex: 1,
    overflow: 'hidden',
  },
});
