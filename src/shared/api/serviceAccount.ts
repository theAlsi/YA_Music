import { Account, ServiceResult } from '@shared/types';

import { apiClient } from './config';

// Получение данных пользователя
export const getAccountSettings = (signal?: AbortSignal) =>
  apiClient
    .get<ServiceResult<Account>>('/account/settings', { signal })
    .then(r => r.data);
