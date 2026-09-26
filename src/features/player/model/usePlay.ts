import { useEffect } from 'react';

import { useMusicStore } from '@entities/music';

import { getFileInfo } from '@shared/api';
import {
  getLosslessRequestParams,
  setDefaultEqualiser,
  useApi,
} from '@shared/lib';
import { VLCPlayer } from '@shared/native';
import { getFieldFromStorage } from '@shared/storage';

export const usePlay = () => {
  const currentTrack = useMusicStore(s => s.currentTrack);
  const setPresets = useMusicStore(s => s.setPresets);

  const { run: getFile } = useApi(getFileInfo);

  // 1. Инициализация плеера и восстановление эквалайзера при монтировании
  useEffect(() => {
    const initializePlayer = async () => {
      // Инициализируем нативный плеер (создаём VLCMediaPlayer)
      VLCPlayer.initialize();

      // Загружаем список пресетов
      const presets = await VLCPlayer.getEqualizerPresets();
      setPresets(['Default', ...presets]);

      // Восстанавливаем настройки эквалайзера
      const preset = (await getFieldFromStorage('currentPreset')) as string;

      if (preset) {
        VLCPlayer.setEqualizerPreset(preset);

        return;
      }

      await setDefaultEqualiser();
    };

    initializePlayer();
  }, []);

  // 2. Воспроизведение / пауза при смене трека
  useEffect(() => {
    const playTrack = async () => {
      if (!currentTrack?.id) return;

      const params = getLosslessRequestParams(Number(currentTrack.id));

      const fileInform = await getFile(params);

      if (!fileInform) return;

      const streamUrl = fileInform.result.downloadInfo.url;

      VLCPlayer.play(streamUrl);
    };

    if (!currentTrack?.id) {
      VLCPlayer.pause();

      return;
    }

    playTrack();
  }, [currentTrack?.id]);
};
