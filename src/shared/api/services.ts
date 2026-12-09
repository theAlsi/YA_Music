import type {
  FeedbackPayload,
  LikeTracksService,
  PendingFeedback,
  ServiceResult,
  StationTracksResult,
} from '@shared/types';

import { apiClient } from './config';

// Лайк трека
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

// Дизлайк трека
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

// Удаление лайка трека
export const removeLikeTrackService = (
  signal?: AbortSignal,
  userId?: string,
  trackId?: string,
) =>
  apiClient
    .post(`users/${userId}/likes/tracks/${trackId}/remove`, null, { signal })
    .then(r => r.data);

// Получение всех лайкнутых треков по пользователю
export const getLikeTracksService = (signal?: AbortSignal, userId?: string) =>
  apiClient
    .get<ServiceResult<LikeTracksService>>(`/users/${userId}/likes/tracks`, {
      signal,
    })
    .then(r => r.data);

// Фидбек по треку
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

// Получение очередной партии треков для сессии пользователя на основании фидбэка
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
