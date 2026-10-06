import { useCallback } from 'react';

import { useMusicStore } from '@entities/music';

import { Track } from '@shared/types';

interface UseSelectTrack {
  currentTrack: Track | null;
  selectTrack: (track: Track | null, isSaveCurrentTrack?: boolean) => void;
}

export const useSelectTrack = (): UseSelectTrack => {
  const setCurrentTrack = useMusicStore(s => s.setCurrentTrack);
  const currentTrack = useMusicStore(s => s.currentTrack);

  const selectTrack = useCallback(
    (track: Track | null, isSaveCurrentTrack?: boolean) => {
      setCurrentTrack(track, isSaveCurrentTrack);
    },
    [setCurrentTrack],
  );

  return {
    currentTrack,
    selectTrack,
  };
};
