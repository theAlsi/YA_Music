import { useEffect } from 'react';

import { NativeModules } from 'react-native';

import { useMusicStore } from '@entities/music';

import { getFileInfo } from '@shared/api';
import { getLosslessRequestParams, useApi } from '@shared/lib';
import { getFieldFromStorage } from '@shared/storage';

const { VLCPlayerModule } = NativeModules;

export const usePlay = () => {
  const currentTrackId = useMusicStore(s => s.currentTrackId);
  const setPresets = useMusicStore(s => s.setPresets);

  const { run: getFile } = useApi(getFileInfo);

  // 1. Инициализация плеера и восстановление эквалайзера при монтировании
  useEffect(() => {
    const initializePlayer = async () => {
      // Инициализируем нативный плеер (создаём VLCMediaPlayer)
      VLCPlayerModule.initialize();

      // Загружаем список пресетов
      const presets = await VLCPlayerModule.getEqualizerPresets();
      setPresets(presets);

      // Восстанавливаем настройки эквалайзера
      const preset = await getFieldFromStorage('currentPreset');

      if (preset) {
        VLCPlayerModule.setEqualizerPreset(preset);

        return;
      }

      const curentBand = await getFieldFromStorage('currentBand');

      if (!curentBand) return;

      Object.entries(curentBand).forEach(([key, value]) => {
        VLCPlayerModule.setEqualizerBand(Number(key), value);
      });
    };

    initializePlayer();
  }, []);

  // 2. Воспроизведение / пауза при смене трека
  useEffect(() => {
    const playTrack = async () => {
      if (!currentTrackId) return;

      const params = getLosslessRequestParams(currentTrackId);

      const fileInform = await getFile(params);

      if (!fileInform) return;

      console.log(fileInform);

      const streamUrl = fileInform.result.downloadInfo.url;

      VLCPlayerModule.play(streamUrl);
    };

    if (!currentTrackId) {
      VLCPlayerModule.pause();

      return;
    }

    playTrack();
  }, [currentTrackId]);
};
