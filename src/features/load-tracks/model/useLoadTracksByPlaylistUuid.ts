import { useCallback, useState } from 'react';

import { getFileInfo, getTracksByPlaylistUuidService } from '@shared/api';
import { useApi } from '@shared/lib';
import { TrackDownload } from '@shared/native';
import { Track } from '@shared/types';

import { transformTracks } from './transform-tracks';

interface UseLoadTracksByPlaylistUuid {
  tracks: {
    id: string;
    tracks: Track[];
  } | null;
  getLoadTracksByPlaylistUuid: (playlistUuid: string) => Promise<void>;
  onDownloadPlaylistByUuid: (playlistUuid: string) => Promise<void>;
}

export const useLoadTracksByPlaylistUuid = (): UseLoadTracksByPlaylistUuid => {
  const [tracks, setTracks] = useState<{ id: string; tracks: Track[] } | null>(
    null,
  );

  const { run: getTracks } = useApi(getTracksByPlaylistUuidService);
  const { run: getFile } = useApi(getFileInfo);

  const fetchTracksByPlaylistUuid = async (
    playlistUuid: string,
  ): Promise<Track[]> => {
    try {
      const getResult = await getTracks(playlistUuid);

      if (!getResult) return [];

      return (getResult?.result?.tracks || [])
        .map(item => item?.track || null)
        .filter(item => item !== null);
    } catch (err) {
      console.error(err);
      return [];
    }
  };

  const getLoadTracksByPlaylistUuid = useCallback(
    async (playlistUuid: string) => {
      setTracks({
        id: playlistUuid,
        tracks: await fetchTracksByPlaylistUuid(playlistUuid),
      });
    },
    [],
  );

  const onDownloadPlaylistByUuid = useCallback(async (playlistUuid: string) => {
    const tmpTracks = await fetchTracksByPlaylistUuid(playlistUuid);

    if (tmpTracks.length === 0) return;

    const downloadsTrack = await transformTracks(tmpTracks, getFile);

    TrackDownload.downloadTracks(downloadsTrack);
  }, []);

  return {
    tracks,
    getLoadTracksByPlaylistUuid,
    onDownloadPlaylistByUuid,
  };
};
