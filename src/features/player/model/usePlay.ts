import { useEffect } from 'react';

import { NativeEventEmitter, NativeModules } from 'react-native';

import { useShallow } from 'zustand/shallow';

import { useMusicStore } from '@entities/music';

import { getFileInfo } from '@shared/api';
import {
  getLosslessRequestParams,
  setDefaultEqualiser,
  useApi,
} from '@shared/lib';
import { VLCPlayer } from '@shared/native';
import { getFieldFromStorage } from '@shared/storage';

const { VLCPlayerModule } = NativeModules;
const emitter = new NativeEventEmitter(VLCPlayerModule);

export const usePlay = () => {
  const { currentTrack, setPresets, setUrlTrack, setPlayerStatus } =
    useMusicStore(
      useShallow(s => ({
        currentTrack: s.currentTrack,
        setPresets: s.setPresets,
        setUrlTrack: s.setUrlTrack,
        setPlayerStatus: s.setPlayerStatus,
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

      await setDefaultEqualiser();
    };

    const sub = emitter.addListener('onPlayerStateChanged', event => {
      setPlayerStatus({
        isPlaying: event.isPlaying,
        duration: event.duration,
      });
    });

    initializePlayer();

    return () => sub.remove();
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
      setUrlTrack(streamUrl);
    };

    if (!currentTrack?.id) {
      VLCPlayer.pause();

      return;
    }

    playTrack();
  }, [currentTrack?.id]);
};
