import { useCallback } from 'react';

import { useMusicStore } from '@entities/music';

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

  downloadTrack: (track: Track) => Promise<void>;
  addTrackToPlaylist: (playlistUuid: string, track: Track) => Promise<void>;
  createPlaylistWithTrack: (track: Track) => Promise<void>;
}

export const useUpgradePlaylist = (): UseUpgradePlaylist => {
  const { run: getFile } = useApi(getFileInfo);
  const { run: upgradePlaylist } = useApi(upgradePlaylistService);
  const { run: createPlaylist } = useApi(createPlaylistService);

  const playlists = useMusicStore(s => s.playlists);
  const userId = useMusicStore(s => s.userId);
  const togglePlaylistUpdate = useMusicStore(s => s.togglePlaylistUpdate);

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

  const addTrackToPlaylist = useCallback(
    async (playlistUuid: string, track: Track) => {
      try {
        const foundPlaylist = playlists.find(
          playlist => playlist.playlistUuid === playlistUuid,
        );

        if (!foundPlaylist || !userId) return;

        await upgradePlaylist({
          op: 'insert',
          userId: String(userId),
          kind: foundPlaylist.kind,
          trackId: track.id,
          albumId: String(track.albums[0].id),
          revisionPlaylist: foundPlaylist.revision,
          trackIndexInPlaylist: foundPlaylist.tracks.length,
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

    downloadTrack,
    addTrackToPlaylist,
    createPlaylistWithTrack,
  };
};
