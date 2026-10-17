import React, { useMemo, useState } from 'react';

import { Pressable, StyleSheet, Text, View } from 'react-native';

import Animated from 'react-native-reanimated';

import { useSelectTrack } from '@features/select-track';

import { TrackListItemMenu } from '@widgets/track-list-item-menu';

import { formatDuration, useAnchorOverlay } from '@shared/lib';
import { HoverChangedEvent, HoverTrackingView } from '@shared/native';
import { usePlayer } from '@shared/player-context';
import {
  COLOR_TEXT_SECONDARY,
  HEIGHT_TRACK_ITEM,
  TRACK_HOVER,
  TRACK_PLAYING,
  TRACK_PLAYING_HOVER,
} from '@shared/theme';
import { Track } from '@shared/types';
import { IconButton, IconEqualizer, TrackSmall } from '@shared/ui';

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
  const { isPlaying } = usePlayer();

  const { ref, open, isOverlay } = useAnchorOverlay();

  const [hasMenu, setHasMenu] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const isHoveredWithoutOverlay = useMemo(
    () => isHovered && !isOverlay,
    [isHovered, isOverlay],
  );

  const { currentTrack, selectTrack } = useSelectTrack();

  const isActive = useMemo(
    () => track?.id === String(currentTrack?.id),
    [track?.id, currentTrack?.id],
  );

  const handleClickTrack = () => {
    if (!track?.id) return;

    selectTrack(track, isSaveCurrentTrack);
  };

  const handleOpenMenu = () => {
    if (!track) return;

    setHasMenu(true);

    open(({ close }) => <TrackListItemMenu track={track} onClose={close} />, {
      placement: 'top-end',
      closeOnOutsidePress: true,
      onClose: () => {
        setHasMenu(false);
      },
    });
  };

  const handleHoverChange = (event: HoverChangedEvent) => {
    setIsHovered(event.nativeEvent.isHovering);
  };

  return (
    <HoverTrackingView onHoverChanged={handleHoverChange}>
      <Pressable onPress={handleClickTrack}>
        <Animated.View
          style={[
            styles.playlistItem,
            isHoveredWithoutOverlay && { backgroundColor: TRACK_HOVER },
            isActive && { backgroundColor: TRACK_PLAYING },
            isHoveredWithoutOverlay &&
              !isOverlay && { backgroundColor: TRACK_PLAYING_HOVER },
          ]}
        >
          <TrackSmall track={track || null} />

          <View ref={ref} style={styles.wrapperDuration}>
            {isHoveredWithoutOverlay || hasMenu ? (
              <IconButton
                name="ellipsis-horizontal"
                size={30}
                color={COLOR_TEXT_SECONDARY}
                onPress={handleOpenMenu}
              />
            ) : (
              <Text style={styles.duration}>
                {formatDuration(track?.durationMs)}
              </Text>
            )}
          </View>

          {isActive && (
            <IconEqualizer
              playing={isPlaying}
              size={15}
              style={styles.iconEqual}
            />
          )}

          {!isActive && index && <Text style={styles.iconEqual}>{index}.</Text>}
        </Animated.View>
      </Pressable>
    </HoverTrackingView>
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
    backgroundColor: 'transparent',
    cursor: 'pointer',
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
  wrapperDuration: {
    width: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
