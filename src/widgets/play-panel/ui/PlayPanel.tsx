import { useEffect, useState } from 'react';

import { StyleSheet, View } from 'react-native';

import { normalizedTrackData } from '@shared/lib';
import { VLCPlayer, TrackDownload, VLCPlayerEmitter } from '@shared/native';
import { usePlayer } from '@shared/player-context';
import { BACKGROUND_SURFACE, COLOR_ACTIVE } from '@shared/theme';
import { Track } from '@shared/types';
import { IconButton, ProgressBar, TrackSmall } from '@shared/ui';

import { PlayPanelControl } from './PlayPanelControl';

interface PlayPanelProps {
  isNotTrack: boolean;
  track: Track | null;
  urlTrack: string | null;
  isLiked: boolean;
  onLikeClick: (isLike: boolean, position: number) => void;
  onChangeTrack: (next: boolean, position: number) => void;
}

export function PlayPanel({
  isNotTrack,
  track,
  urlTrack,
  isLiked,
  onLikeClick,
  onChangeTrack,
}: PlayPanelProps) {
  const { duration } = usePlayer();

  const [position, setPosition] = useState(0);
  const [ratio, setRatio] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const subTimer = VLCPlayerEmitter.addListener(
      'onPlayerTimeChanged',
      event => {
        setPosition(event.position * 100);
      },
    );

    return () => {
      subTimer.remove();
    };
  }, []);

  useEffect(() => {
    if (isDragging || duration === 0) return;

    setRatio(position / 100);
  }, [duration, isDragging, position]);

  const handleNewPosition = (seek: number) => {
    VLCPlayer.seek(seek);
  };

  const handleDownLoadFile = async () => {
    if (!urlTrack || !track?.title) return;

    const data = normalizedTrackData(track);

    TrackDownload.downloadTrack(urlTrack, data.title, data.meta);
  };

  return (
    <View style={styles.player}>
      <ProgressBar
        duration={duration}
        ratio={ratio}
        onSeekPlayer={handleNewPosition}
        onDragging={isDrag => setIsDragging(isDrag)}
      />

      <View style={styles.panel}>
        <View style={styles.panelLeft}>
          <TrackSmall track={track} isOneLineTitle={false} />
        </View>

        <PlayPanelControl
          isLiked={isLiked}
          onLikeClick={isLike => onLikeClick(isLike, position)}
          onChangeTrack={next => onChangeTrack(next, position)}
        />

        <View style={styles.panelRight}>
          <IconButton
            name="download-outline"
            color={COLOR_ACTIVE}
            size={24}
            onPress={handleDownLoadFile}
            disabled={isNotTrack}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  player: {
    height: 100,
    backgroundColor: BACKGROUND_SURFACE,
    borderRadius: 16,
  },
  panel: {
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  panelRight: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    right: 0,
    marginRight: 16,
  },
  panelLeft: {
    marginLeft: 16,
    paddingVertical: 8,
    position: 'absolute',
    left: 0,
    height: '100%',
    width: '30%',
    overflow: 'hidden',
  },
});
