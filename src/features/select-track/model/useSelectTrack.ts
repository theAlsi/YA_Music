import { useCallback } from 'react';

import { useMusicStore } from '@entities/music';

interface UseSelectTrack {
  currentTrackId: number | null;
  selectTrack: (trackId: number | null) => void;
}

export const useSelectTrack = (): UseSelectTrack => {
  const setCurrentTrackId = useMusicStore(s => s.setCurrentTrackId);
  const currentTrackId = useMusicStore(s => s.currentTrackId);

  const selectTrack = useCallback(
    (trackId: number | null) => {
      setCurrentTrackId(trackId);
    },
    [setCurrentTrackId],
  );

  return {
    currentTrackId,
    selectTrack,
  };
};
