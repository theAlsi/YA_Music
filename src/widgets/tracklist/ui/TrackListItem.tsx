import { useMemo, useState } from 'react';

import { Pressable, StyleSheet, Text, View } from 'react-native';

import Animated from 'react-native-reanimated';

import { useSelectTrack } from '@features/select-track';

import { formatDuration } from '@shared/lib';
import { COLOR_TEXT_SECONDARY, HEIGHT_TRACK_ITEM } from '@shared/theme';
import { Track } from '@shared/types';
import { TrackSmall } from '@shared/ui';

interface TrackListItemProps {
  track?: Track;
}

export function TrackListItem({ track }: TrackListItemProps) {
  const [isHovered, setIsHovered] = useState(false);

  const { currentTrack, selectTrack } = useSelectTrack();

  const isActive = useMemo(
    () => track?.id === String(currentTrack?.id),
    [track?.id, currentTrack?.id],
  );

  const containerStyle = {
    ...styles.playlistItem,
    backgroundColor: isHovered || isActive ? '#2A3550' : 'inherit', // rgba(255,255,255,0.08)
    cursor: 'pointer',
  };

  const handleClickTrack = () => {
    if (!track?.id) return;

    selectTrack(track);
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
        <TrackSmall track={track || null} />

        <View>
          <Text style={styles.duration}>
            {formatDuration(track?.durationMs)}
          </Text>
        </View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  playlistItem: {
    flexDirection: 'row',
    height: HEIGHT_TRACK_ITEM,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 16,
    width: '100%',
    alignItems: 'center',
    overflow: 'hidden',
  },
  duration: {
    color: COLOR_TEXT_SECONDARY,
  },
});
