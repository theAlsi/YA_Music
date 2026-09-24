import { Base64, HmacSHA256 } from 'crypto-es';

// Интерфейс для результата
interface LosslessDownloadInfo {
  ts: number;
  trackId: number;
  quality: string;
  codecs: string;
  transports: string;
  sign: string;
}

function generateSign(params: (string | number)[]): string {
  const stringToSign = params.join('').replace(/,/g, '');

  const key = '7tvSmFbyf5hJnIHhCimDDD';

  const hash = HmacSHA256(stringToSign, key);

  return Base64.stringify(hash).replace(/[=]+$/, '');
}
/**
 * Генерирует параметры для запроса к /get-file-info
 */
export function getLosslessRequestParams(
  trackId: number,
): LosslessDownloadInfo {
  const timestamp = Math.floor(Date.now() / 1000); // Unix timestamp в секундах

  // ВАЖНО: Порядок значений в этой строке должен строго соответствовать исходному коду.
  // Исходный код склеивает значения в порядке: ts, trackId, quality, codecs, transports.
  const paramsValues = [
    timestamp,
    trackId,
    'lossless',
    'flac,aac,he-aac,mp3,flac-mp4,aac-mp4,he-aac-mp4',
    'raw',
  ];

  return {
    ts: timestamp,
    trackId: trackId,
    quality: 'lossless',
    codecs: 'flac,aac,he-aac,mp3,flac-mp4,aac-mp4,he-aac-mp4',
    transports: 'raw',
    sign: generateSign(paramsValues),
  };
}
