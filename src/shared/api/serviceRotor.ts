import {
  RotorDashboard,
  ServiceResult,
  StationTracksResult,
  WheelService,
} from '@shared/types';

import { apiClient } from './config';

// Получение списка станций (скорее всего устаревший)
export const getRotorDashboard = (signal?: AbortSignal) =>
  apiClient
    .get<ServiceResult<RotorDashboard>>('/rotor/stations/dashboard', { signal })
    .then(r => r.data);

export const getWheelService = (signal?: AbortSignal) =>
  apiClient
    .post<WheelService>(
      'wheel/new',
      {
        context: {
          type: 'OTHER',
        },
      },
      { signal },
    )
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
