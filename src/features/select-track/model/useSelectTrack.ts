import { useCallback } from 'react';

import { useMusicStore } from '@entities/music';

import { Track } from '@shared/types';

interface UseSelectTrack {
  currentTrack: Track | null;
  selectTrack: (track: Track | null) => void;
}

export const useSelectTrack = (): UseSelectTrack => {
  const setCurrentTrackId = useMusicStore(s => s.setCurrentTrack);
  const currentTrack = useMusicStore(s => s.currentTrack);

  const selectTrack = useCallback(
    (track: Track | null) => {
      setCurrentTrackId(track);
    },
    [setCurrentTrackId],
  );

  return {
    currentTrack,
    selectTrack,
  };
};
