import { YandexMusicClient } from 'yandex-music-client';

export const yaClient = new YandexMusicClient({
  BASE: 'https://api.music.yandex.net:443',
  HEADERS: {
    Authorization: `***REMOVED***`,
    'Accept-Language': 'ru',
  },
});
