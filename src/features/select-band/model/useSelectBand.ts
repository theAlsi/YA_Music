import { useCallback } from 'react';

import { NativeModules } from 'react-native';

import { useMusicStore } from '@entities/music';

import { setDefaultEqualiser } from '@shared/lib';

const { VLCPlayerModule } = NativeModules;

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

      VLCPlayerModule.setEqualizerBand(indexBand, levelBand);
    },
    [setCurrentBand],
  );

  const selectPreset = useCallback(
    async (preset: string) => {
      const curPreset = preset === 'Default' ? null : preset;

      setCurrentPreset(curPreset);

      if (!curPreset) {
        await setDefaultEqualiser();

        return;
      }

      VLCPlayerModule.setEqualizerPreset(preset);
    },
    [setCurrentPreset],
  );

  return {
    currentPreset,
    selectBand,
    selectPreset,
  };
};
