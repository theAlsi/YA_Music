import { useEffect, useMemo, useRef, useState } from 'react';

import { StyleSheet, View } from 'react-native';

import { useShallow } from 'zustand/shallow';

import { useMusicStore } from '@entities/music';

import { normalizedTitleTrack } from '@shared/lib';
import { VLCPlayer, TrackDownload, VLCPlayerEmitter } from '@shared/native';
import { usePlayer } from '@shared/player-context';
import { BACKGROUND_SURFACE } from '@shared/theme';
import { IconButton, ProgressBar, TrackSmall } from '@shared/ui';

import { PlayPanelControl } from './PlayPanelControl';

export function PlayPanel() {
  const { status, position } = usePlayer();

  const repeatRef = useRef(false);
  const shuffleRef = useRef(false);

  const [duration, setDuration] = useState(0);
  const [ratio, setRatio] = useState(0);
  const [isDraging, setIsDraging] = useState(false);

  const { track, urlTrack, changeTrack, sequenceStatus } = useMusicStore(
    useShallow(s => ({
      track: s.currentTrack,
      urlTrack: s.urlTrack,
      changeTrack: s.changeTrack,
      sequenceStatus: s.sequenceStatus,
    })),
  );

  const isNotTrack = useMemo(() => !track, [track]);

  useEffect(() => {
    const subEnd = VLCPlayerEmitter.addListener('onPlayerEndReached', () => {
      if (repeatRef.current) changeTrack(true, shuffleRef.current);
    });

    return () => {
      subEnd.remove();
    };
  }, []);

  useEffect(() => {
    repeatRef.current = Boolean(sequenceStatus?.repeat);
  }, [sequenceStatus?.repeat]);

  useEffect(() => {
    shuffleRef.current = Boolean(sequenceStatus?.shuffle);
  }, [sequenceStatus?.shuffle]);

  useEffect(() => {
    if (status?.duration) {
      setDuration(status.duration);
    }
  }, [status?.isPlaying]);

  useEffect(() => {
    if (isDraging || duration === 0) return;

    setRatio(position / 100);
  }, [duration, isDraging, position]);

  const handleNewPosition = (seek: number) => {
    VLCPlayer.seek(seek);
  };

  const handleDownLoadFile = async () => {
    if (!urlTrack || !track?.title) return;

    const title = normalizedTitleTrack(track.title);

    TrackDownload.downloadTrack(urlTrack, title);
  };

  return (
    <View style={styles.player}>
      <ProgressBar
        duration={duration}
        ratio={ratio}
        onSeekPlayer={handleNewPosition}
        onDraging={isDrag => setIsDraging(isDrag)}
      />

      <View style={styles.panel}>
        <View style={styles.panelLeft}>
          <TrackSmall track={track} isOneLineTitle={false} />
        </View>

        <PlayPanelControl isShuffle={Boolean(sequenceStatus?.shuffle)} />

        <View style={styles.panelRight}>
          <IconButton
            name="download-outline"
            color="#fff"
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
