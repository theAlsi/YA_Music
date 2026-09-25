import { NativeModules } from 'react-native';

import { getFieldFromStorage } from '@shared/storage';

const { VLCPlayerModule } = NativeModules;

export const setDefaultEqualiser = async () => {
  const curentBand = await getFieldFromStorage('currentBand');

  if (!curentBand) return;

  Object.entries(curentBand).forEach(([key, value]) => {
    VLCPlayerModule.setEqualizerBand(Number(key), value);
  });
};
