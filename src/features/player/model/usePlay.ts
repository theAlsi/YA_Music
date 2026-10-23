import { useEffect } from 'react';

import { useShallow } from 'zustand/shallow';

import { useMusicStore } from '@entities/music';

import { getFileInfo } from '@shared/api';
import {
  getLosslessRequestParams,
  setDefaultEqualizer,
  useApi,
} from '@shared/lib';
import { VLCPlayer } from '@shared/native';
import { getFieldFromStorage } from '@shared/storage';

export const usePlay = () => {
  const { playingTrack, setPresets, setUrlTrack } = useMusicStore(
    useShallow(s => ({
      playingTrack: s.playingTrack,
      setPresets: s.setPresets,
      setUrlTrack: s.setUrlTrack,
    })),
  );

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

      await setDefaultEqualizer();
    };

    initializePlayer();
  }, []);

  // 2. Воспроизведение / пауза при смене трека
  useEffect(() => {
    const playTrack = async () => {
      if (!playingTrack?.id) return;

      const params = getLosslessRequestParams(Number(playingTrack.id));

      const fileInform = await getFile(params);

      if (!fileInform) return;

      const streamUrl = fileInform.result.downloadInfo.url;

      VLCPlayer.play(streamUrl);
      setUrlTrack(streamUrl);
    };

    if (!playingTrack?.id) {
      VLCPlayer.pause();

      return;
    }

    playTrack();
  }, [playingTrack?.id]);
};
