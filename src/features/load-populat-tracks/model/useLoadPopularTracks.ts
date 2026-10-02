import { useCallback, useEffect, useRef, useState } from 'react';

import { useMusicStore } from '@entities/music';

import { getPopularTracksService } from '@shared/api';
import { useApi } from '@shared/lib';
import { Track } from '@shared/types';

interface UseLoadPopularTracks {
  popularTracks: Track[];
}

export const useLoadPopularTracks = (): UseLoadPopularTracks => {
  const mountedRef = useRef(true);

  const { run: getPopularTracks } = useApi(getPopularTracksService);

  const track = useMusicStore(s => s.currentTrack);

  const [popularTracks, setpopularTracks] = useState<Track[]>([]);

  const loadPopularTracks = useCallback(
    async (artistId: string): Promise<void> => {
      if (!mountedRef.current) return;

      try {
        const result = await getPopularTracks(artistId);

        if (!result) return;

        const tracks = result?.result?.tracks;

        if (tracks)
          setpopularTracks(tracks.filter(item => item.id !== track?.id));
      } catch (err) {
        if (mountedRef.current) console.error(err);
      }
    },
    [track],
  );

  useEffect(() => {
    mountedRef.current = true;
    const artistId = track?.artists?.[0]?.id;

    if (artistId) loadPopularTracks(String(artistId));

    return () => {
      mountedRef.current = false;
    };
  }, [track]);

  return {
    popularTracks,
  };
};
