import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { useShallow } from 'zustand/shallow';

import { useMusicStore } from '@entities/music';

import {
  createPlaylistService,
  getPlaylistsKinds,
  getUserPlaylistsByIds,
} from '@shared/api';
import { useApi } from '@shared/lib';
import { Playlist } from '@shared/types';

interface UseLoadPlaylist {
  playlists: Playlist[];
  isLoading: boolean;
  error: Error | null;
  currentPlaylistIndex: string | null;
  onLoadPlaylist: (playListId: string) => void;
  onRefreshPlaylist: () => Promise<void>;
  onLoadPlaylists: () => Promise<void>;
}

export const useLoadPlaylist = (): UseLoadPlaylist => {
  const {
    sourceDefault,
    setSourceDefault,
    setPlaylists,
    playlists,
    userId,
    kinds,
    setKinds,
    update,
  } = useMusicStore(
    useShallow(s => ({
      userId: s.userId,
      kinds: s.kinds,
      setKinds: s.setKinds,
      sourceDefault: s.sourceDefault,
      setSourceDefault: s.setSourceDefault,
      setPlaylists: s.setPlaylist,
      playlists: s.playlists,
      update: s.hasPlaylistsUpdate,
    })),
  );

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const mountedRef = useRef(true);
  const updateRef = useRef(false);

  const { run: getKinds } = useApi(getPlaylistsKinds);
  const { run: getPlaylists } = useApi(getUserPlaylistsByIds);
  const { run: createPlaylist } = useApi(createPlaylistService);

  const currentPlaylistIndex = useMemo(
    () => (sourceDefault?.source === 'playlist' ? sourceDefault.id : null),
    [sourceDefault],
  );

  const onRefreshPlaylist = useCallback(async () => {
    if (!userId) return;

    setIsLoading(true);
    setError(null);

    try {
      const playlistsResult = await getPlaylists(userId, kinds.join(','));

      if (!mountedRef.current) return;

      if (!playlistsResult) {
        setError(new Error('Не удалось загрузить плейлисты'));
        return;
      }

      setPlaylists(playlistsResult.result);
    } catch (err) {
      if (mountedRef.current) {
        setError(err instanceof Error ? err : new Error('Неизвестная ошибка'));
      }
    } finally {
      if (mountedRef.current) {
        setIsLoading(false);
      }
    }
  }, [userId, kinds, getPlaylists]);

  const onLoadPlaylists = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      if (!userId) return;

      const kindsResult = await getKinds(userId);

      if (!kindsResult) return;

      setKinds(kindsResult.result);

      const playlistsResult = await getPlaylists(
        userId,
        kindsResult.result.join(','),
      );

      if (!mountedRef.current) return;

      if (!playlistsResult) {
        setError(new Error('Не удалось загрузить плейлисты'));
        return;
      }

      setPlaylists(playlistsResult.result);
    } catch (err) {
      if (mountedRef.current) {
        setError(err instanceof Error ? err : new Error('Неизвестная ошибка'));
      }
    } finally {
      if (mountedRef.current) {
        setIsLoading(false);
      }
    }
  }, [userId]);

  useEffect(() => {
    mountedRef.current = true;
    onLoadPlaylists();

    return () => {
      mountedRef.current = false;
    };
  }, [onLoadPlaylists]);

  useEffect(() => {
    if (update === updateRef.current) return;

    onRefreshPlaylist();

    updateRef.current = update;
  }, [update]);

  const onLoadPlaylist = useCallback(
    async (playListId: string) => {
      if (playListId === '0') {
        try {
          if (!userId) return;

          await createPlaylist(String(userId));

          onLoadPlaylists();
        } catch (err) {
          console.error(err);
        }

        return;
      }

      setSourceDefault({
        source: 'playlist',
        id: String(playListId),
      });
    },
    [playlists],
  );

  return {
    playlists,
    isLoading,
    error,
    currentPlaylistIndex,
    onLoadPlaylist,
    onLoadPlaylists,
    onRefreshPlaylist,
  };
};
