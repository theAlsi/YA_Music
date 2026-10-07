import { VLCPlayer } from '@shared/native';
import { getFieldFromStorage } from '@shared/storage';

export const setDefaultEqualizer = async () => {
  const currentBand = await getFieldFromStorage('currentBand');

  if (!currentBand) return;

  Object.entries(currentBand).forEach(([key, value]) => {
    VLCPlayer.setEqualizerBand(Number(key), value);
  });
};
