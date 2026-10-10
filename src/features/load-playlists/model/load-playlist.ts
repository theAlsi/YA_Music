import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { useShallow } from 'zustand/shallow';

import { useMusicStore } from '@entities/music';

import { getPlaylistsKinds, getUserPlaylistsByIds } from '@shared/api';
import { getAccountSettings } from '@shared/api';
import { useApi } from '@shared/lib';
import { Playlist } from '@shared/types';

interface UseLoadPlaylist {
  playlists: Playlist[];
  isLoading: boolean;
  error: Error | null;
  currentPlaylistIndex: string | null;
  onLoadPlaylist: (playListId: string) => void;
  onRefreshPlaylist: () => Promise<void>;
}

export const useLoadPlaylist = (): UseLoadPlaylist => {
  const {
    setUserId,
    setKinds,
    sourceDefault,
    setSourceDefault,
    setPlaylists,
    playlists,
    userId,
    kinds,
  } = useMusicStore(
    useShallow(s => ({
      userId: s.userId,
      setUserId: s.setUserId,
      kinds: s.kinds,
      setKinds: s.setKinds,
      sourceDefault: s.sourceDefault,
      setSourceDefault: s.setSourceDefault,
      setPlaylists: s.setPlaylist,
      playlists: s.playlists,
    })),
  );

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const mountedRef = useRef(true);

  const { run: getAccount } = useApi(getAccountSettings);
  const { run: getPlaylists } = useApi(getUserPlaylistsByIds);
  const { run: getKinds } = useApi(getPlaylistsKinds);

  const currentPlaylistIndex = useMemo(
    () => (sourceDefault?.source === 'playlist' ? sourceDefault.id : null),
    [sourceDefault],
  );

  const onRefreshPlaylist = useCallback(async () => {
    if (!userId) return;

    setIsLoading(true);
    setError(null);

    try {
      const playlistsResult = await getPlaylists(userId, kinds.join(', '));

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

  const loadPlaylists = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const account = await getAccount();

      if (!mountedRef.current || !account) return;

      const uid = account.result.uid;

      if (!uid) {
        setError(new Error('Не удалось получить UID пользователя'));
        return;
      }

      setUserId(uid);

      const kindsResult = await getKinds(uid);

      if (!mountedRef.current) return;

      if (!kindsResult) {
        setError(new Error('Не удалось получить список плейлистов'));
        return;
      }

      setKinds(kindsResult.result);

      const playlistsResult = await getPlaylists(
        uid,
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
  }, [setUserId, setKinds]);

  useEffect(() => {
    mountedRef.current = true;
    loadPlaylists();

    return () => {
      mountedRef.current = false;
    };
  }, [loadPlaylists]);

  const onLoadPlaylist = useCallback(
    (playListId: string) => {
      if (playListId === '0') return;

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
    onRefreshPlaylist,
  };
};
