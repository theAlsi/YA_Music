import { useEffect, useState } from 'react';

import { View } from 'react-native';

import { normalizedTrackData } from '@shared/lib';
import { VLCPlayer, TrackDownload, VLCPlayerEmitter } from '@shared/native';
import { usePlayer } from '@shared/player-context';
import { useTheme } from '@shared/theme';
import { Track } from '@shared/types';
import { IconButton, ProgressBar, TrackSmall } from '@shared/ui';

import { useStyles } from './PlayPanel.styles';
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
  const styles = useStyles();
  const { colors } = useTheme();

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

    TrackDownload.downloadTracks([
      {
        url: urlTrack,
        name: data.title,
        metadata: data.meta,
      },
    ]);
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
            color={colors.color_active}
            size={24}
            onPress={handleDownLoadFile}
            disabled={isNotTrack}
          />
        </View>
      </View>
    </View>
  );
}
