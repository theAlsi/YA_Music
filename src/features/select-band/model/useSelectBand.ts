import { useCallback } from 'react';

import { useMusicStore } from '@entities/music';

import { setDefaultEqualizer } from '@shared/lib';
import { VLCPlayer } from '@shared/native';

interface UseSelectBand {
  currentPreset: string | null;
  selectBand: (indexBand: number, levelBand: number) => void;
  selectPreset: (preset: string) => void;
}

export const useSelectBand = (): UseSelectBand => {
  const currentPreset = useMusicStore(s => s.currentPreset);

  const setCurrentBand = useMusicStore(s => s.setCurrentBand);

  const setCurrentPreset = useMusicStore(s => s.setCurrentPreset);

  const selectBand = useCallback(
    (indexBand: number, levelBand: number) => {
      setCurrentBand(indexBand, levelBand);

      VLCPlayer.setEqualizerBand(indexBand, levelBand);
    },
    [setCurrentBand],
  );

  const selectPreset = useCallback(
    async (preset: string) => {
      const curPreset = preset === 'Default' ? null : preset;

      setCurrentPreset(curPreset);

      if (!curPreset) {
        await setDefaultEqualizer();

        return;
      }

      VLCPlayer.setEqualizerPreset(preset);
    },
    [setCurrentPreset],
  );

  return {
    currentPreset,
    selectBand,
    selectPreset,
  };
};
