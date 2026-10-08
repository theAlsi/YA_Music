import { useCallback, useState } from 'react';

import { getTracksByAlbumIdService } from '@shared/api';
import { useApi } from '@shared/lib';
import { Track } from '@shared/types';

interface UseLoadTracksByAlbumId {
  tracks: {
    id: string;
    tracks: Track[];
  } | null;
  getLoadTracksByAlbumId: (albumId: number) => Promise<void>;
}

export const useLoadTracksByAlbumId = (): UseLoadTracksByAlbumId => {
  const [tracks, setTracks] = useState<{ id: string; tracks: Track[] } | null>(
    null,
  );

  const { run: getTracks } = useApi(getTracksByAlbumIdService);

  const getLoadTracksByAlbumId = useCallback(async (albumId: number) => {
    try {
      const getResult = await getTracks(albumId);

      if (!getResult) return;

      const getTracksFromAlbum = (getResult?.result?.volumes || []).flat();

      setTracks({
        id: String(albumId),
        tracks: getTracksFromAlbum,
      });
    } catch (err) {
      console.error(err);
    }
  }, []);

  return {
    tracks,
    getLoadTracksByAlbumId,
  };
};
