import { useEffect } from 'react';

import { NativeModules } from 'react-native';

import { useMusicStore } from '@entities/music';

import { getFileInfo } from '@shared/api';
import { getLosslessRequestParams, useApi } from '@shared/lib';

const { VLCPlayerModule } = NativeModules;

export const usePlay = () => {
  const currentTrackId = useMusicStore(s => s.currentTrackId);
  const setPresets = useMusicStore(s => s.setPresets);

  const { run: getFile } = useApi(getFileInfo);

  useEffect(() => {
    const playTrack = async () => {
      if (!currentTrackId) return;

      const params = getLosslessRequestParams(currentTrackId); // 151712843

      const fileInform = await getFile(params);

      if (!fileInform) return;

      console.log(fileInform);

      const streamUrl = fileInform.result.downloadInfo.url;

      VLCPlayerModule.play(streamUrl);
      VLCPlayerModule.setEqualizerPreset('Rock');
    };

    if (!currentTrackId) {
      VLCPlayerModule.pause();

      return;
    }

    playTrack();
  }, [currentTrackId]);

  useEffect(() => {
    const getPresets = async () => {
      const presets = await VLCPlayerModule.getEqualizerPresets();

      setPresets(presets);
    };

    getPresets();
  }, []);
};
