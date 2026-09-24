import { useCallback, useEffect, useRef, useState } from 'react';
import {
  getDownloadInfo,
  getFileInfo,
  getPlaylistsKinds,
  getUserPlaylistsByIds,
} from '@shared/api';
import { useMusicStore } from '@entities/music';
import { useShallow } from 'zustand/shallow';
import { getLosslessRequestParams, useApi } from '@shared/lib';
import { getAccountSettings } from '@shared/api';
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

  const { run: getDownload } = useApi(getDownloadInfo);
  const { run: getFile } = useApi(getFileInfo);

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

      const p = await getDownload('149964894:41452185');

      console.log('Info', p);

      const params = getLosslessRequestParams(149964894); // 151712843

      const f = await getFile(params);

      console.log('File', params, f?.result);
    } catch (err) {
      if (mountedRef.current) {
        console.log(err);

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
