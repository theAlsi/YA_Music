import { useCallback, useEffect, useRef, useState } from 'react';

import { useShallow } from 'zustand/shallow';

import { useMusicStore } from '@entities/music';

import {
  getPlaylistsKinds,
  getRotor,
  getRotorById,
  getUserPlaylistsByIds,
} from '@shared/api';
import { getAccountSettings } from '@shared/api';
import { useApi } from '@shared/lib';
import { Playlist } from '@shared/types';

interface UseLoadPlaylist {
  playlists: Playlist[];
  isLoading: boolean;
  error: Error | null;
}

export const useLoadPlaylist = (): UseLoadPlaylist => {
  const { setUserId, setKinds, setPlaylist, playlists } = useMusicStore(
    useShallow(s => ({
      setUserId: s.setUserId,
      setKinds: s.setKinds,
      setPlaylist: s.setPlaylist,
      playlists: s.playlists,
    })),
  );

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const mountedRef = useRef(true);

  const { run: getAccount } = useApi(getAccountSettings);
  const { run: getPlaylists } = useApi(getUserPlaylistsByIds);
  const { run: getKinds } = useApi(getPlaylistsKinds);

  const { run: getRotors } = useApi(getRotor);
  const { run: getRotor1 } = useApi(getRotorById);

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
        kindsResult.result.join(', '),
      );

      if (!mountedRef.current) return;

      if (!playlistsResult) {
        setError(new Error('Не удалось загрузить плейлисты'));
        return;
      }

      setPlaylist(playlistsResult.result);

      console.log(await getRotors());
      console.log(await getRotor1('genre:allrock'));
    } catch (err) {
      if (mountedRef.current) {
        setError(err instanceof Error ? err : new Error('Неизвестная ошибка'));
      }
    } finally {
      if (mountedRef.current) {
        setIsLoading(false);
      }
    }
  }, [setUserId, setKinds, setPlaylist]);

  useEffect(() => {
    mountedRef.current = true;
    loadPlaylists();

    return () => {
      mountedRef.current = false;
    };
  }, [loadPlaylists]);

  return {
    playlists,
    isLoading,
    error,
  };
};
