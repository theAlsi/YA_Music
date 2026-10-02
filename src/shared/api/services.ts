import type {
  Account,
  AlbumsByAristService,
  FeedbackPayload,
  LikeTracksService,
  PendingFeedback,
  Playlist,
  PopularTracksService,
  RotorDashboard,
  ServiseResult,
  StationTracksResult,
  TrackDownloadInfo,
  TrackFileInfo,
} from '@shared/types';

import { apiClient } from './config';

export const getAccountSettings = (signal?: AbortSignal) =>
  apiClient
    .get<ServiseResult<Account>>('/account/settings', { signal })
    .then(r => r.data);

export const getUserPlaylistsByIds = (
  signal?: AbortSignal,
  userId?: number,
  kinds?: string,
  mixed = true,
  richTracks = true,
) =>
  apiClient
    .get<ServiseResult<Playlist[]>>(`/users/${userId}/playlists`, {
      params: { kinds, mixed, richTracks },
      signal,
    })
    .then(r => r.data);

export const getPlaylistsKinds = (
  signal?: AbortSignal,
  userId?: number,
  addPlaylistWithLikes = true,
) =>
  apiClient
    .get<ServiseResult<number[]>>(`/users/${userId}/playlists/list/kinds`, {
      params: { addPlaylistWithLikes },
      signal,
    })
    .then(r => r.data);

export const getDownloadInfo = (signal?: AbortSignal, trackId?: string) =>
  apiClient
    .get<ServiseResult<TrackDownloadInfo[]>>(
      `/tracks/${trackId}/download-info`,
      { signal },
    )
    .then(r => r.data);

export const getFileInfo = (signal?: AbortSignal, params?: any) =>
  apiClient
    .get<ServiseResult<TrackFileInfo>>('/get-file-info', {
      params,
      signal,
    })
    .then(r => r.data);

export const getRotorDashboard = (signal?: AbortSignal) =>
  apiClient
    .get<ServiseResult<RotorDashboard>>('/rotor/stations/dashboard', { signal })
    .then(r => r.data);

export const getStationByIdService = (
  signal?: AbortSignal,
  stationId?: string,
) =>
  apiClient
    .get<ServiseResult<StationTracksResult>>(
      `/rotor/station/${stationId}/tracks`,
      { signal },
    )
    .then(r => r.data);

export const setLikeTrackService = (
  signal?: AbortSignal,
  userId?: string,
  trackId?: string,
) =>
  apiClient
    .post(`users/${userId}/likes/tracks/add`, null, {
      params: { 'track-id': trackId },
      signal,
    })
    .then(r => r.data);

export const setDislikeTrackService = (
  signal?: AbortSignal,
  userId?: string,
  trackId?: string,
) =>
  apiClient
    .post(`users/${userId}/dislikes/tracks/add`, null, {
      params: { 'track-id': trackId },
      signal,
    })
    .then(r => r.data);

export const removeLikeTrackService = (
  signal?: AbortSignal,
  userId?: string,
  trackId?: string,
) =>
  apiClient
    .post(`users/${userId}/likes/tracks/${trackId}/remove`, null, { signal })
    .then(r => r.data);

export const getLikeTraksService = (signal?: AbortSignal, userId?: string) =>
  apiClient
    .get<ServiseResult<LikeTracksService>>(`/users/${userId}/likes/tracks`, {
      signal,
    })
    .then(r => r.data);

export const feedbackStationService = (
  signal?: AbortSignal,
  radioSessionId?: string,
  payload?: FeedbackPayload,
) =>
  apiClient
    .post(
      `rotor/session/${radioSessionId}/feedback/`,
      {
        event: {
          type: payload?.type,
          timestamp: new Date().toISOString(),
          trackId: payload?.trackId,
          ...(payload?.totalPlayedSeconds && {
            totalPlayedSeconds: payload.totalPlayedSeconds,
          }),
        },
        batchId: payload?.batchId,
        from: payload?.from,
      },
      { signal },
    )
    .then(r => r.data);

export const getSessionTracksService = (
  signal?: AbortSignal,
  radioSessionId?: string,
  queue?: string[],
  feedbacks?: PendingFeedback[],
) =>
  apiClient
    .post<ServiseResult<StationTracksResult>>(
      `rotor/session/${radioSessionId}/tracks`,
      { queue, feedbacks },
      { signal },
    )
    .then(r => r.data);

// Получение трэков артиста по ID
export const getPopularTracksService = (
  signal?: AbortSignal,
  artistId?: string,
) =>
  apiClient
    .get<ServiseResult<PopularTracksService>>(`/artists/${artistId}/tracks`, {
      signal,
    })
    .then(r => r.data);

// Получение трэков артиста по ID
export const getAlbumByAristIdService = (
  signal?: AbortSignal,
  artistId?: string,
) =>
  apiClient
    .get<ServiseResult<AlbumsByAristService>>(
      `/artists/${artistId}/blocks/artist-albums`,
      { signal },
    )
    .then(r => r.data);
