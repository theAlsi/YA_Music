import { useCallback, useEffect } from 'react';

import { useMusicStore } from '@entities/music';

import { VLCPlayer } from '@shared/native';

interface UseSelectVolume {
  volume: number;
  setVolume: (volume: number) => Promise<void>;
}

export const useSelectVolume = (): UseSelectVolume => {
  const volumeStore = useMusicStore(s => s.volume);
  const setVolumeStore = useMusicStore(s => s.setVolume);

  const setVolume = useCallback(
    async (volume: number) => {
      setVolumeStore(volume);
    },
    [setVolumeStore],
  );

  useEffect(() => {
    VLCPlayer.setVolume(volumeStore);
  }, [volumeStore]);

  return {
    volume: volumeStore,
    setVolume,
  };
};
