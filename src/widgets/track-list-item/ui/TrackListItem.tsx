import React, { useMemo, useState } from 'react';

import { Pressable, StyleSheet, Text, View } from 'react-native';

import Animated from 'react-native-reanimated';

import { useSelectTrack } from '@features/select-track';

import { formatDuration } from '@shared/lib';
import { usePlayer } from '@shared/player-context';
import {
  COLOR_ACCENT,
  COLOR_TEXT_SECONDARY,
  HEIGHT_TRACK_ITEM,
} from '@shared/theme';
import { Track } from '@shared/types';
import { IconEqualizer, TrackSmall } from '@shared/ui';

interface TrackListItemProps {
  track?: Track;
  index?: number;
  isSaveCurrentTrack?: boolean;
}

const TrackListItemComponent = ({
  track,
  index,
  isSaveCurrentTrack = true,
}: TrackListItemProps) => {
  const { status } = usePlayer();

  const [isHovered, setIsHovered] = useState(false);

  const { currentTrack, selectTrack } = useSelectTrack();

  const isActive = useMemo(
    () => track?.id === String(currentTrack?.id),
    [track?.id, currentTrack?.id],
  );

  const containerStyle = {
    ...styles.playlistItem,
    backgroundColor: isHovered || isActive ? COLOR_ACCENT : 'inherit',
    cursor: 'pointer',
  };

  const handleClickTrack = () => {
    if (!track?.id) return;

    selectTrack(track, isSaveCurrentTrack);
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

        {isActive && (
          <IconEqualizer
            playing={status?.isPlaying || false}
            size={15}
            style={styles.iconEqual}
          />
        )}

        {!isActive && index && <Text style={styles.iconEqual}>{index}.</Text>}
      </Animated.View>
    </Pressable>
  );
};

export const TrackListItem = React.memo(TrackListItemComponent);

const styles = StyleSheet.create({
  playlistItem: {
    flexDirection: 'row',
    height: HEIGHT_TRACK_ITEM,
    paddingVertical: 8,
    paddingLeft: 28,
    paddingRight: 16,
    borderRadius: 16,
    width: '100%',
    alignItems: 'center',
    overflow: 'hidden',
  },
  duration: {
    color: COLOR_TEXT_SECONDARY,
  },
  iconEqual: {
    position: 'absolute',
    left: 2,
    color: COLOR_TEXT_SECONDARY,
    fontSize: 10,
  },
});
