import { useCallback } from 'react';

import { useMusicStore } from '@entities/music';

import { Track } from '@shared/types';

interface UseSelectTrack {
  playingTrack: Track | null;
  selectTrack: (track: Track | null, isSaveCurrentTrack?: boolean) => void;
}

export const useSelectTrack = (): UseSelectTrack => {
  const setCurrentTrack = useMusicStore(s => s.setCurrentTrack);
  const playingTrack = useMusicStore(s => s.playingTrack);

  const selectTrack = useCallback(
    (track: Track | null, isSaveCurrentTrack?: boolean) => {
      setCurrentTrack(track, isSaveCurrentTrack);
    },
    [setCurrentTrack],
  );

  return {
    playingTrack,
    selectTrack,
  };
};
