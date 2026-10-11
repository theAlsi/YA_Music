import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';

import { loadToken } from '@shared/storage';

// Ссылка для получения токена в яндекс музыке. На странице https://music.yandex.ru/ включаем тротлинг и в строку браузера вставляем строку ниже
// https://oauth.yandex.ru/authorize?response_type=token&client_id=23cabbbdc6cd418abb4b39c32c41195d

export const BASE_URL = 'https://api.music.yandex.net';
export const HEADER: Record<string, string> = {
  'Content-Type': 'application/json',
  Accept: 'application/json',
  'Accept-Language': 'ru',
  'x-yandex-music-client': 'YandexMusicWebNext/1.0.0',
};

export const apiClient: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: HEADER,
  timeout: 15000,
});

apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const token = await loadToken();

    if (token) {
      config.headers = config.headers ?? {};
      config.headers.Authorization = `OAuth ${token}`;
    }

    // console.log('[REQUEST]', {
    //   method: config.method?.toUpperCase(),
    //   url: config.url,
    //   baseURL: config.baseURL,
    //   params: config.params,
    //   data: config.data,
    //   headers: config.headers,
    // });

    return config;
  },
  error => Promise.reject(error),
);

// apiClient.interceptors.response.use(
//   response => {
//     // Успешный ответ
//     console.log('[RESPONSE]', {
//       status: response.status,
//       url: response.config.url,
//       params: response.config.params,
//       data: response.data,
//     });

//     return response;
//   },
//   error => {
//     // Ошибка: сеть, 4xx, 5xx, таймаут и т.д.
//     console.log('[RESPONSE ERROR]', {
//       message: error.message,
//       code: error.code, // 'ECONNABORTED' при таймауте
//       status: error.response?.status,
//       statusText: error.response?.statusText,
//       url: error.config?.url,
//       params: error.config?.params,
//       responseData: error.response?.data, // тело ответа сервера
//       requestHeaders: error.config?.headers,
//     });

//     return Promise.reject(error);
//   },
// );
