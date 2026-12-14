import { useCallback, useMemo } from 'react';

import { useShallow } from 'zustand/shallow';

import { SourceDefault, useMusicStore } from '@entities/music';

import {
  createPlaylistService,
  getFileInfo,
  upgradePlaylistService,
} from '@shared/api';
import {
  getLosslessRequestParams,
  normalizedTrackData,
  useApi,
} from '@shared/lib';
import { TrackDownload } from '@shared/native';
import { Playlist, Track } from '@shared/types';

interface UseUpgradePlaylist {
  playlists: Playlist[];
  source: SourceDefault | null;
  isDeleteTrackFromPlaylist: boolean;

  hasCurrentTrackInTrackQueue: (track: Track) => boolean;
  downloadTrack: (track: Track) => Promise<void>;
  upgradePlaylistByTrack: (
    track: Track,
    playlistUuid?: string,
  ) => Promise<void>;
  createPlaylistWithTrack: (track: Track) => Promise<void>;
  updateQueueTrack: (track: Track, isRemove?: boolean) => void;
  onMyWave: (stationId: string) => void;
}

export const useUpgradePlaylist = (): UseUpgradePlaylist => {
  const { run: getFile } = useApi(getFileInfo);
  const { run: upgradePlaylist } = useApi(upgradePlaylistService);
  const { run: createPlaylist } = useApi(createPlaylistService);

  const {
    playlists,
    userId,
    togglePlaylistUpdate,
    source,
    tracks,
    updateQueue,
    setSource,
  } = useMusicStore(
    useShallow(s => ({
      playlists: s.playlists,
      userId: s.userId,
      togglePlaylistUpdate: s.togglePlaylistUpdate,
      source: s.sourceDefault,
      tracks: s.tracks,
      updateQueue: s.updateTrackInQueue,
      setSource: s.setSourceDefault,
    })),
  );

  const isDeleteTrackFromPlaylist = useMemo((): boolean => {
    const foundPlaylist = playlists.find(
      playlist => playlist.playlistUuid === source?.id,
    );

    if (!foundPlaylist) return false;

    return source?.source === 'playlist' && foundPlaylist.kind > 1000;
  }, [playlists, source]);

  const hasCurrentTrackInTrackQueue = useCallback(
    (track: Track) => tracks.some(item => item.id === track.id),
    [tracks],
  );

  const updateQueueTrack = useCallback(
    (track: Track, isRemove = false) => updateQueue(track, isRemove),
    [updateQueue],
  );

  const downloadTrack = useCallback(
    async (track: Track) => {
      try {
        const params = getLosslessRequestParams(Number(track.id));

        const fileInform = await getFile(params);

        if (!fileInform) return;

        const streamUrl = fileInform.result.downloadInfo.url;

        if (!streamUrl || !track?.title) return;

        const data = normalizedTrackData(track);

        TrackDownload.downloadTracks([
          {
            url: streamUrl,
            name: data.title,
            metadata: data.meta,
          },
        ]);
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

  const onMyWave = useCallback((stationId: string) => {
    setSource({
      source: 'station',
      id: stationId,
    });
  }, []);

  return {
    playlists,
    source,
    hasCurrentTrackInTrackQueue,
    isDeleteTrackFromPlaylist,

    downloadTrack,
    upgradePlaylistByTrack,
    createPlaylistWithTrack,
    updateQueueTrack,
    onMyWave,
  };
};
