import type {
  Account,
  Album,
  AlbumsByArtistService,
  FeedbackPayload,
  LikeTracksService,
  PendingFeedback,
  Playlist,
  PopularTracksService,
  RotorDashboard,
  SearchMixed,
  ServiceItems,
  ServiceResult,
  StationTracksResult,
  TrackDownloadInfo,
  TrackFileInfo,
} from '@shared/types';

import { apiClient } from './config';

export const getAccountSettings = (signal?: AbortSignal) =>
  apiClient
    .get<ServiceResult<Account>>('/account/settings', { signal })
    .then(r => r.data);

export const getUserPlaylistsByIds = (
  signal?: AbortSignal,
  userId?: number,
  kinds?: string,
  mixed = true,
  richTracks = true,
) =>
  apiClient
    .get<ServiceResult<Playlist[]>>(`/users/${userId}/playlists`, {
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
    .get<ServiceResult<number[]>>(`/users/${userId}/playlists/list/kinds`, {
      params: { addPlaylistWithLikes },
      signal,
    })
    .then(r => r.data);

export const getDownloadInfo = (signal?: AbortSignal, trackId?: string) =>
  apiClient
    .get<ServiceResult<TrackDownloadInfo[]>>(
      `/tracks/${trackId}/download-info`,
      { signal },
    )
    .then(r => r.data);

export const getFileInfo = (signal?: AbortSignal, params?: any) =>
  apiClient
    .get<ServiceResult<TrackFileInfo>>('/get-file-info', {
      params,
      signal,
    })
    .then(r => r.data);

export const getRotorDashboard = (signal?: AbortSignal) =>
  apiClient
    .get<ServiceResult<RotorDashboard>>('/rotor/stations/dashboard', { signal })
    .then(r => r.data);

// Получение треков по id музыкального канала
export const getStationByIdService = (
  signal?: AbortSignal,
  stationId?: string,
) =>
  apiClient
    .post<ServiceResult<StationTracksResult>>(
      '/rotor/session/new',
      {
        seeds: [stationId],
        includeTracksInResponse: true,
        includeWaveModel: true,
        interactive: true,
      },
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

export const getLikeTracksService = (signal?: AbortSignal, userId?: string) =>
  apiClient
    .get<ServiceResult<LikeTracksService>>(`/users/${userId}/likes/tracks`, {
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
    .post<ServiceResult<StationTracksResult>>(
      `rotor/session/${radioSessionId}/tracks`,
      { queue, feedbacks },
      { signal },
    )
    .then(r => r.data);

// Получение треков артиста по ID
export const getPopularTracksService = (
  signal?: AbortSignal,
  artistId?: string,
) =>
  apiClient
    .get<ServiceResult<PopularTracksService>>(`/artists/${artistId}/tracks`, {
      signal,
    })
    .then(r => r.data);

// Получение альбомов артиста по ID
export const getAlbumByArtistIdService = (
  signal?: AbortSignal,
  artistId?: string,
) =>
  apiClient
    .get<ServiceItems<AlbumsByArtistService[]>>(
      `/artists/${artistId}/blocks/artist-albums`,
      { signal },
    )
    .then(r => r.data);

export const getSearchMixedService = (
  signal?: AbortSignal,
  text?: string,
  size = 50,
) =>
  apiClient
    .get<ServiceResult<SearchMixed>>(`/search/instant/mixed`, {
      params: {
        text,
        type: 'album,artist,playlist,track',
        page: 0,
        pageSize: size,
        withLikesCount: true,
        withBestResults: true,
      },
      signal,
    })
    .then(r => r.data);

// Получение треков по id альбома
export const getTracksByAlbumIdService = (
  signal?: AbortSignal,
  albumId?: number,
) =>
  apiClient
    .get<ServiceResult<Album>>(`albums/${albumId}/with-tracks`, {
      params: {
        resumeStream: false,
        richTracks: true,
        withListeningFinished: true,
      },
      signal,
    })
    .then(r => r.data);

// Получение треков по playlistUuid плейлиста
export const getTracksByPlaylistUuidService = (
  signal?: AbortSignal,
  playlistUuid?: string,
) =>
  apiClient
    .get<ServiceResult<Playlist>>(`playlist/${playlistUuid}`, {
      params: {
        resumeStream: false,
        richTracks: true,
      },
      signal,
    })
    .then(r => r.data);

// Создание плейлиста
export const createPlaylistService = (
  signal?: AbortSignal,
  userId?: string,
  title = 'Новый плейлист',
) =>
  apiClient
    .post(`users/${userId}/playlists/create`, null, {
      params: {
        title,
        visibility: 'public',
      },
      signal,
    })
    .then(r => r.data);

// Изменение изображения плейлиста
export const updatePlaylistCoverService = async (
  signal?: AbortSignal,
  userId?: string,
  kid?: number,
  image?: string,
) => {
  const formData = new FormData();

  if (image) {
    formData.append('image', {
      uri: image,
      name: 'cover.jpg',
      type: 'image/jpeg',
    } as any);
  }

  const { data } = await apiClient.post(
    `users/${userId}/playlists/${kid}/cover/upload`,
    formData,
    {
      headers: { 'Content-Type': 'multipart/form-data' },
      signal,
    },
  );

  return data;
};

// Изменение заголовка  плейлиста
export const updatePlaylistNameService = (
  signal?: AbortSignal,
  userId?: string,
  kid?: number,
  value?: string,
) =>
  apiClient
    .post(`users/${userId}/playlists/${kid}/name`, null, {
      params: {
        value,
      },
      signal,
    })
    .then(r => r.data);
