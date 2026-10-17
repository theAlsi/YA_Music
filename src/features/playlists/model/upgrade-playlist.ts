import { useCallback } from 'react';

import { SourceDefault, useMusicStore } from '@entities/music';

import {
  createPlaylistService,
  getFileInfo,
  upgradePlaylistService,
} from '@shared/api';
import {
  getLosslessRequestParams,
  normalizedTitleTrack,
  useApi,
} from '@shared/lib';
import { TrackDownload } from '@shared/native';
import { Playlist, Track } from '@shared/types';

interface UseUpgradePlaylist {
  playlists: Playlist[];
  source: SourceDefault | null;

  downloadTrack: (track: Track) => Promise<void>;
  upgradePlaylistByTrack: (
    track: Track,
    playlistUuid?: string,
  ) => Promise<void>;
  createPlaylistWithTrack: (track: Track) => Promise<void>;
}

export const useUpgradePlaylist = (): UseUpgradePlaylist => {
  const { run: getFile } = useApi(getFileInfo);
  const { run: upgradePlaylist } = useApi(upgradePlaylistService);
  const { run: createPlaylist } = useApi(createPlaylistService);

  const playlists = useMusicStore(s => s.playlists);
  const userId = useMusicStore(s => s.userId);
  const togglePlaylistUpdate = useMusicStore(s => s.togglePlaylistUpdate);
  const source = useMusicStore(s => s.sourceDefault);

  const downloadTrack = useCallback(
    async (track: Track) => {
      try {
        const params = getLosslessRequestParams(Number(track.id));

        const fileInform = await getFile(params);

        if (!fileInform) return;

        const streamUrl = fileInform.result.downloadInfo.url;

        if (!streamUrl || !track?.title) return;

        const title = normalizedTitleTrack(
          `${track.title}_${track.artists[0].name}`,
        );

        TrackDownload.downloadTrack(streamUrl, title);
      } catch (err) {
        console.error(err);
      }
    },
    [getFile],
  );

  // Изменение содержимого плейлиста. Если playlistUuid есть, то добавляем трек, если нет, то берем текущий и удаляем
  const upgradePlaylistByTrack = useCallback(
    async (track: Track, playlistUuid?: string) => {
      try {
        if (!playlistUuid && source?.source !== 'playlist') return;

        const searched = playlistUuid || source?.id;

        const foundPlaylist = playlists.find(
          playlist => playlist.playlistUuid === searched,
        );

        if (!foundPlaylist || !userId) return;

        await upgradePlaylist({
          op: playlistUuid ? 'insert' : 'delete',
          userId: String(userId),
          kind: foundPlaylist.kind,
          trackId: track.id,
          albumId: String(track.albums[0].id),
          revisionPlaylist: foundPlaylist.revision,
          trackIndexInPlaylist: playlistUuid ? foundPlaylist.tracks.length : 0,
        });

        // Обновляем плейлисты
        togglePlaylistUpdate();
      } catch (err) {
        console.error(err);
      }
    },
    [upgradePlaylist],
  );

  const createPlaylistWithTrack = useCallback(async (track: Track) => {
    try {
      if (!userId) return;

      const newPlaylistResult = await createPlaylist(String(userId));

      if (!newPlaylistResult) return;

      const newPlaylist = newPlaylistResult.result;

      await upgradePlaylist({
        op: 'insert',
        userId: String(userId),
        kind: newPlaylist.kind,
        trackId: track.id,
        albumId: String(track.albums[0].id),
        revisionPlaylist: newPlaylist.revision,
        trackIndexInPlaylist: 0,
      });

      // Обновляем плейлисты
      togglePlaylistUpdate();
    } catch (err) {
      console.error(err);
    }
  }, []);

  return {
    playlists,
    source,

    downloadTrack,
    upgradePlaylistByTrack,
    createPlaylistWithTrack,
  };
};
