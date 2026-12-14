import { Cover } from './service';

export type Artist = {
  composer: boolean;
  cover?: Cover | null;
  decomposed?: Array<any> | null;
  genres: Array<any>;
  id: string | number;
  name: string;
  various: boolean;
  popularTracks?: Array<Track> | null;
  /**
   * Имеются ли в продаже билеты на концерт
   */
  ticketsAvailable?: boolean | null;
  regions?: Array<string> | null;
};

export type Album = {
  /**
   * Идентификатор альбома
   */
  id: number;
  /**
   * Ошибка получения альбома
   */
  error?: string | null;
  /**
   * Название альбома
   */
  title: string;
  /**
   * Тип альбома
   */
  type: 'single' | 'podcast';
  /**
   * Мета тип
   */
  metaType: 'single' | 'podcast' | 'music';
  /**
   * Год релиза
   */
  year: number;
  /**
   * Дата релиза в формате ISO 8601
   */
  releaseDate: string;
  /**
   * Ссылка на обложку
   */
  coverUri: string;
  /**
   * Ссылка на превью Open Graph
   */
  ogImage: string;
  /**
   * Жанр музыки
   */
  genre: string;
  buy: Array<any>;
  /**
   * Количество треков.
   */
  trackCount: number;
  /**
   * Является ли альбом новым
   */
  recent: boolean;
  /**
   * Популярен ли альбом у слушателей
   */
  veryImportant: boolean;
  /**
   * Артисты
   */
  artists: Array<Artist>;
  /**
   * Лейблы
   */
  labels: Array<{
    id?: number;
    name?: string;
  }>;
  /**
   * Доступен ли альбом
   */
  available: boolean;
  /**
   * Доступен ли альбом для пользователей с подпиской
   */
  availableForPremiumUsers: boolean;
  /**
   * Доступен ли альбом из приложения для телефона
   */
  availableForMobile: boolean;
  /**
   * Доступен ли альбом частично для пользователей без подписки
   */
  availablePartially: boolean;
  /**
   * ID лучших треков альбома
   */
  bests: Array<number>;
  /**
   * Прероллы
   */
  prerolls: Array<any>;
  /**
   * Треки альбома, разделенные по дискам.
   */
  volumes: Array<Array<Track>> | null;
};

export interface Track {
  albums: Array<Album>;
  artists: Array<Artist>;
  available: boolean;
  availableForPremiumUsers: boolean;
  availableFullWithoutPermission: boolean;
  /**
   * Cover uri template
   */
  coverUri: string;
  durationMs: number;
  fileSize: number;
  id: string;
  lyricsAvailable: boolean;
  major: {
    id: number;
    name: string;
  };
  normalization: {
    gain: number;
    peak: number;
  };
  ogImage: string;
  previewDurationMs: number;
  realId: string;
  rememberPosition: boolean;
  storageDir: string;
  title: string;
  type: string;
  backgroundVideoUri?: string;
}

export interface TrackItem {
  id: number;
  playCount: number;
  recent: boolean;
  timestamp: string;
  /**
   * Null when tracks are not riched
   */
  track?: Track;
}

export interface TrackDownloadInfo {
  /**
   * Кодек аудиофайла
   */
  codec: 'mp3' | 'aac';
  /**
   * Усиление
   */
  gain: boolean;
  /**
   * Предварительный просмотр
   */
  preview: string;
  /**
   * Ссылка на XML документ содержащий данные для загрузки трека
   */
  downloadInfoUrl: string;
  /**
   * Прямая ли ссылка
   */
  direct: boolean;
  /**
   * Битрейт аудиофайла в кбит/с
   */
  bitrateInKbps: number;
}

export interface TrackFileInfo {
  downloadInfo: {
    bitrate: number;
    codec: string;
    gain: boolean;
    key: string;
    quality: string;
    realId: string;
    trackId: string;
    transport: string;
    url: string;
    urls: string[];
  };
}

export interface TrackLike {
  id: string;
  albumId: string;
  timestamp: string;
}
export interface LikeTracksService {
  library: {
    playlistUuid: string;
    revision: number;
    tracks: TrackLike[];
  };
}

export type FeedbackType =
  | 'trackStarted'
  | 'trackFinished'
  | 'like'
  | 'unlike'
  | 'dislike'
  | 'skip';

export interface FeedbackPayload {
  type: FeedbackType;
  trackId: string;
  timestamp: string;
  batchId: string;
  from: string;
  totalPlayedSeconds?: number;
  trackLengthSeconds?: number;
}

export interface PendingFeedback {
  from: string;
  batchId: string;
  event: {
    type: FeedbackType;
    timestamp: string;
    trackId: string;
    totalPlayedSeconds?: number;
    trackLengthSeconds?: number;
  };
}

export interface TrackMetadata {
  artist?: string;
  album?: string;
  composer?: string;
  year?: number;
}

export interface TracksDownload {
  url: string;
  name: string;
  metadata?: TrackMetadata;
}
