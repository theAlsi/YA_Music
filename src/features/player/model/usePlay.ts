import { useEffect } from 'react';

import { NativeModules } from 'react-native';

import { useMusicStore } from '@entities/music';

import { getFileInfo } from '@shared/api';
import { getLosslessRequestParams, useApi } from '@shared/lib';

const { AudioPlayerModule } = NativeModules;

export const usePlay = () => {
  const currentTrackId = useMusicStore(s => s.currentTrackId);

  const { run: getFile } = useApi(getFileInfo);

  useEffect(() => {
    const playTrack = async () => {
      if (!currentTrackId) return;

      const params = getLosslessRequestParams(currentTrackId); // 151712843

      const fileInform = await getFile(params);

      if (!fileInform) return;

      const streamUrl = fileInform.result.downloadInfo.url;

      AudioPlayerModule.play(streamUrl);
    };

    if (!currentTrackId) {
      AudioPlayerModule.pause();

      return;
    }

    playTrack();
  }, [currentTrackId]);
};
