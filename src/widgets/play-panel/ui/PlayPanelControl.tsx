import { useEffect, useMemo, useState } from 'react';

import { StyleSheet, View } from 'react-native';

import { useMusicStore, SequenceStatus } from '@entities/music';

import { VLCPlayer } from '@shared/native';
import { usePlayer } from '@shared/player-context';
import { getFieldFromStorage } from '@shared/storage';
import { COLOR_ACTIVE } from '@shared/theme';
import { IconButton } from '@shared/ui';

interface PlayPanelControlProps {
  isShuffle: boolean;
  isLiked: boolean;

  onLikeClick: (isLike: boolean) => void;
}

export function PlayPanelControl({
  isShuffle,
  isLiked,
  onLikeClick,
}: PlayPanelControlProps) {
  const { status } = usePlayer();

  const changeTrack = useMusicStore(s => s.changeTrack);
  const setSequenceStatus = useMusicStore(s => s.setSequenceStatus);
  const sourceDefault = useMusicStore(s => s.sourceDefault);

  const [sequence, setSequence] = useState<SequenceStatus | null>(null);

  const isNotShuffle = useMemo(
    () => sourceDefault?.source === 'station',
    [sourceDefault?.source],
  );

  useEffect(() => {
    const loadStatus = async () => {
      const sequenceStorage = (await getFieldFromStorage(
        'sequenceStatus',
      )) as SequenceStatus;

      setSequence(sequenceStorage);
    };

    loadStatus();
  }, []);

  const handleStartStop = () => {
    if (status?.isPlaying) {
      VLCPlayer.pause();

      return;
    }

    VLCPlayer.resume();
  };

  const handleSetSequence = (key: keyof SequenceStatus) => {
    setSequence(prev => ({ ...prev, [key]: !sequence?.[key] }));
    setSequenceStatus(key, !sequence?.[key]);
  };

  const handleLike = (isLike: boolean) => {
    onLikeClick(isLike);
  };

  return (
    <View style={styles.panelCenter}>
      <IconButton
        name="heart-dislike-outline"
        color={COLOR_ACTIVE}
        size={24}
        onPress={() => handleLike(false)}
      />

      <IconButton
        name="shuffle-outline"
        color={
          isNotShuffle
            ? 'rgba(255,255,255,0.2)'
            : sequence?.shuffle
            ? COLOR_ACTIVE
            : '#fff'
        }
        size={24}
        disabled={isNotShuffle}
        onPress={() => handleSetSequence('shuffle')}
      />

      <IconButton
        name="play-skip-back"
        color="#fff"
        size={24}
        onPress={() => changeTrack(false, !isNotShuffle && isShuffle)}
      />

      <IconButton
        name={
          status?.isPlaying ? 'pause-circle-outline' : 'play-circle-outline'
        }
        color={COLOR_ACTIVE}
        size={48}
        onPress={handleStartStop}
      />

      <IconButton
        name="play-skip-forward"
        color="#fff"
        size={24}
        onPress={() => changeTrack(true, !isNotShuffle && isShuffle)}
      />

      <IconButton
        name="repeat-outline"
        color={sequence?.repeat ? COLOR_ACTIVE : '#fff'}
        size={24}
        onPress={() => handleSetSequence('repeat')}
      />

      <IconButton
        name={isLiked ? 'heart-sharp' : 'heart-outline'}
        color={COLOR_ACTIVE}
        size={24}
        onPress={() => handleLike(true)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  panelCenter: {
    flex: 1,
    flexDirection: 'row',
    gap: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
