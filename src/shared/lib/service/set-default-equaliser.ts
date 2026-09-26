import { VLCPlayer } from '@shared/native';
import { getFieldFromStorage } from '@shared/storage';

export const setDefaultEqualiser = async () => {
  const curentBand = await getFieldFromStorage('currentBand');

  if (!curentBand) return;

  Object.entries(curentBand).forEach(([key, value]) => {
    VLCPlayer.setEqualizerBand(Number(key), value);
  });
};
