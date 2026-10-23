import { useCallback, useEffect, useRef, useState } from 'react';

import { useMusicStore } from '@entities/music';

import { getAlbumByArtistIdService } from '@shared/api';
import { useApi } from '@shared/lib';
import { AlbumArtist } from '@shared/types';

interface UseLoadAlbums {
  albums: AlbumArtist[];
}

export const useLoadAlbums = (): UseLoadAlbums => {
  const mountedRef = useRef(true);

  const { run: getAlbums } = useApi(getAlbumByArtistIdService);

  const track = useMusicStore(s => s.playingTrack);

  const [albums, setAlbums] = useState<AlbumArtist[]>([]);

  const loadAlbums = useCallback(
    async (artistId: string): Promise<void> => {
      if (!mountedRef.current) return;

      try {
        const result = await getAlbums(artistId);

        if (!result) return;

        const resultItems = result?.items || [];

        const resultAlbums = resultItems.map(item => ({
          ...item.data.album,
          releaseDate: item.data.releaseDate,
        }));

        if (resultAlbums) setAlbums(resultAlbums);
      } catch (err) {
        if (mountedRef.current) console.error(err);
      }
    },
    [track],
  );

  useEffect(() => {
    mountedRef.current = true;
    const artistId = track?.artists?.[0]?.id;

    if (artistId) loadAlbums(String(artistId));

    return () => {
      mountedRef.current = false;
    };
  }, [track]);

  return {
    albums,
  };
};
