import { useCallback, useState } from 'react';

import { getFileInfo, getTracksByAlbumIdService } from '@shared/api';
import { useApi } from '@shared/lib';
import { TrackDownload } from '@shared/native';
import { Track } from '@shared/types';

import { transformTracks } from './transform-tracks';

interface UseLoadTracksByAlbumId {
  tracks: {
    id: string;
    tracks: Track[];
  } | null;
  getLoadTracksByAlbumId: (albumId: number) => Promise<void>;
  onDownloadAlbumById: (albumId: number) => Promise<void>;
}

export const useLoadTracksByAlbumId = (): UseLoadTracksByAlbumId => {
  const [tracks, setTracks] = useState<{ id: string; tracks: Track[] } | null>(
    null,
  );

  const { run: getTracks } = useApi(getTracksByAlbumIdService);
  const { run: getFile } = useApi(getFileInfo);

  const fetchTrackByAlbumId = async (albumId: number): Promise<Track[]> => {
    try {
      const getResult = await getTracks(albumId);

      if (!getResult) return [];

      return (getResult?.result?.volumes || []).flat();
    } catch (err) {
      console.error(err);
      return [];
    }
  };

  const getLoadTracksByAlbumId = useCallback(async (albumId: number) => {
    setTracks({
      id: String(albumId),
      tracks: await fetchTrackByAlbumId(albumId),
    });
  }, []);

  const onDownloadAlbumById = useCallback(async (albumId: number) => {
    const tmpTracks = await fetchTrackByAlbumId(albumId);

    if (tmpTracks.length === 0) return;

    const downloadsTrack = await transformTracks(tmpTracks, getFile);

    TrackDownload.downloadTracks(downloadsTrack);
  }, []);

  return {
    tracks,
    getLoadTracksByAlbumId,
    onDownloadAlbumById,
  };
};
