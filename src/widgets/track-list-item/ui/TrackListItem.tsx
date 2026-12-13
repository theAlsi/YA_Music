import React, { useMemo, useState } from 'react';

import { Pressable, Text, View } from 'react-native';

import Animated from 'react-native-reanimated';

import { useSelectTrack } from '@features/select-track';

import { TrackListItemMenu } from '@widgets/track-list-item-menu';

import { formatDuration, useAnchorOverlay } from '@shared/lib';
import { HoverChangedEvent, HoverTrackingView } from '@shared/native';
import { usePlayer } from '@shared/player-context';
import { useTheme } from '@shared/theme';
import { Track } from '@shared/types';
import { IconButton, IconEqual, TrackSmall } from '@shared/ui';

import { useStyles } from './TrackListItem.styles';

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
  const styles = useStyles();
  const { colors } = useTheme();

  const { isPlaying } = usePlayer();

  const { ref, open, isOverlay } = useAnchorOverlay();

  const [hasMenu, setHasMenu] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const isHoveredWithoutOverlay = useMemo(
    () => isHovered && !isOverlay,
    [isHovered, isOverlay],
  );

  const { playingTrack, selectTrack } = useSelectTrack();

  const isActive = useMemo(
    () => track?.id === String(playingTrack?.id),
    [track?.id, playingTrack?.id],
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
            isHoveredWithoutOverlay && { backgroundColor: colors.track_hover },
            isActive && { backgroundColor: colors.track_playing },
            isHoveredWithoutOverlay &&
              !isOverlay && { backgroundColor: colors.track_playing_hover },
          ]}
        >
          <TrackSmall track={track || null} />

          <View ref={ref} style={styles.wrapperDuration}>
            {isHoveredWithoutOverlay || hasMenu ? (
              <IconButton
                name="ellipsis-horizontal"
                size={30}
                color={colors.text_secondary}
                onPress={handleOpenMenu}
              />
            ) : (
              <Text style={styles.duration}>
                {formatDuration(track?.durationMs)}
              </Text>
            )}
          </View>

          {isActive && (
            <IconEqual playing={isPlaying} size={15} style={styles.iconEqual} />
          )}

          {!isActive && index && <Text style={styles.iconEqual}>{index}.</Text>}
        </Animated.View>
      </Pressable>
    </HoverTrackingView>
  );
};

export const TrackListItem = React.memo(TrackListItemComponent);
