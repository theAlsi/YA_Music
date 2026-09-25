import { useCallback } from 'react';

import { NativeModules } from 'react-native';

import { useMusicStore } from '@entities/music';

const { VLCPlayerModule } = NativeModules;

interface UseSelectBand {
  selectBand: (indexBand: number, levelBand: number) => void;
}

export const useSelectBand = (): UseSelectBand => {
  const setCurrentBand = useMusicStore(s => s.setCurrentBand);

  const selectBand = useCallback(
    (indexBand: number, levelBand: number) => {
      setCurrentBand(indexBand, levelBand);

      VLCPlayerModule.setEqualizerBand(indexBand, levelBand);
    },
    [setCurrentBand],
  );

  return {
    selectBand,
  };
};
