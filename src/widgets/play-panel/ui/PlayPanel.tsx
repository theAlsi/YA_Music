import { useEffect, useState } from 'react';

import { StyleSheet, View } from 'react-native';

import { useMusicStore } from '@entities/music';

import { IconButton, ProgressBar } from '@shared/components';
import { VLCPlayer } from '@shared/native';

export function PlayPanel() {
  const [duration, setDuration] = useState(0);
  const [ratio, setRatio] = useState(0);
  const [isDraging, setIsDraging] = useState(false);
  const [isDuration, setIsDuration] = useState(false);

  const track = useMusicStore(s => s.currentTrack);

  useEffect(() => {
    if (track?.id) {
      setDuration(track.durationMs);
      setIsDuration(true);
    }
  }, [track?.id]);

  useEffect(() => {
    if (isDraging || duration === 0) return;

    const interval = setInterval(async () => {
      if (isDuration) {
        const realDuration = await VLCPlayer.getDuration();

        if (realDuration !== 0) {
          setIsDuration(false);
          setDuration(realDuration);
        }
      }

      const position = await VLCPlayer.getPosition();

      setRatio(position / duration);
    }, 250);

    return () => clearInterval(interval);
  }, [duration, isDraging]);

  const handleNewPosition = (position: number) => {
    VLCPlayer.seek(position);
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
        <IconButton
          name="play-skip-back"
          color="#fff"
          size={24}
          onPress={() => {
            console.log('Press');
          }}
        />

        <IconButton
          name="play-circle-outline"
          color="#fff"
          size={48}
          onPress={() => {
            console.log('Press');
          }}
        />

        <IconButton
          name="play-skip-forward"
          color="#fff"
          size={24}
          onPress={() => {
            console.log('Press');
          }}
        />

        <IconButton
          name="download-outline"
          color="#fff"
          size={24}
          onPress={() => {
            console.log('Press');
          }}
        />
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
    gap: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
