import { useCallback, useState } from 'react';

import { getTracksByPlaylistUuidService } from '@shared/api';
import { useApi } from '@shared/lib';
import { Track } from '@shared/types';

interface UseLoadTracksByPlaylistUuid {
  tracks: Track[];
  getLoadTracksByPlaylistUuid: (playlistUuid: string) => Promise<void>;
}

export const useLoadTracksByPlaylistUuid = (): UseLoadTracksByPlaylistUuid => {
  const [tracks, setTracks] = useState<Track[]>([]);

  const { run: getTracks } = useApi(getTracksByPlaylistUuidService);

  const getLoadTracksByPlaylistUuid = useCallback(
    async (playlistUuid: string) => {
      try {
        const getResult = await getTracks(playlistUuid);

        if (!getResult) return;

        const getTracksFromAlbum = (getResult?.result?.tracks || [])
          .map(item => item?.track || null)
          .filter(item => item !== null);

        setTracks(getTracksFromAlbum);
      } catch (err) {
        console.error(err);
      }
    },
    [],
  );

  return {
    tracks,
    getLoadTracksByPlaylistUuid,
  };
};
