import { useEffect, useMemo, useRef, useState } from 'react';

import { StyleSheet, View } from 'react-native';

import { useMusicStore } from '@entities/music';

import { normalizedTitleTrack } from '@shared/lib';
import { VLCPlayer, TrackDownload } from '@shared/native';
import { usePlayer } from '@shared/player-context';
import { IconButton, ProgressBar, TrackSmall } from '@shared/ui';

export function PlayPanel() {
  const { status, position } = usePlayer();

  const isHandlePause = useRef(true);

  const [duration, setDuration] = useState(0);
  const [ratio, setRatio] = useState(0);
  const [isDraging, setIsDraging] = useState(false);

  const track = useMusicStore(s => s.currentTrack);
  const urlTrack = useMusicStore(s => s.urlTrack);
  const changeTrack = useMusicStore(s => s.changeTrack);

  const isNotTrack = useMemo(() => !track, [track]);

  useEffect(() => {
    if (status?.duration) {
      setDuration(status.duration);
    }

    // При воспроизведении устанавливаем признак в false (если нажимаем паузу руками, то isHandlePause = true)
    // if (status?.isPlaying) isHandlePause.current = false;

    // if (!status?.isPlaying && !isHandlePause.current) {
    //   // Переключаем трэк по переходе воспроизведения в паузу
    //   changeTrack();
    // }
  }, [status?.isPlaying]);

  useEffect(() => {
    if (isDraging || duration === 0) return;

    setRatio(position / 100);
  }, [duration, isDraging, position]);

  const handleNewPosition = (seek: number) => {
    VLCPlayer.seek(seek);
  };

  const handleStartStop = () => {
    if (status?.isPlaying) {
      isHandlePause.current = true;

      VLCPlayer.pause();
      return;
    }

    VLCPlayer.resume();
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

        <View style={styles.panelCenter}>
          <IconButton
            name="play-skip-back"
            color="#fff"
            size={24}
            onPress={() => changeTrack(false)}
          />

          <IconButton
            name={
              status?.isPlaying ? 'pause-circle-outline' : 'play-circle-outline'
            }
            color="#ff0"
            size={48}
            onPress={handleStartStop}
          />

          <IconButton
            name="play-skip-forward"
            color="#fff"
            size={24}
            onPress={changeTrack}
          />
        </View>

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
    backgroundColor: '#282c34',
    borderRadius: 16,
  },
  panel: {
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  panelCenter: {
    flex: 1,
    flexDirection: 'row',
    gap: 32,
    alignItems: 'center',
    justifyContent: 'center',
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
