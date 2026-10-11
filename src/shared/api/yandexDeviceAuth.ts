// Публичные credential официального Android-приложения Яндекс.Музыки
const DEFAULT_CLIENT_ID = '23cabbbdc6cd418abb4b39c32c41195d';
const DEFAULT_CLIENT_SECRET = '53bc75238f0c4d08a118e51fe9203300';
const DEFAULT_DEVICE_NAME = 'YandexMusicAPI';
const OAUTH_BASE_URL = 'https://oauth.yandex.ru';

export interface DeviceCode {
  device_code: string;
  user_code: string;
  verification_url: string;
  expires_in: number;
  interval: number;
}

export interface OAuthToken {
  access_token: string;
  refresh_token?: string;
  expires_in?: number;
  token_type?: string;
}

function randDeviceId(): string {
  const chars =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < 10; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export async function requestDeviceCode(
  deviceId?: string,
  deviceName?: string,
  clientId?: string,
): Promise<DeviceCode> {
  const data = new URLSearchParams({
    client_id: clientId || DEFAULT_CLIENT_ID,
    device_id: deviceId || randDeviceId(),
    device_name: deviceName || DEFAULT_DEVICE_NAME,
  });

  const response = await fetch(`${OAUTH_BASE_URL}/device/code`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: data.toString(),
  });

  if (!response.ok) {
    throw new Error(`Device code request failed: ${response.status}`);
  }
  return response.json();
}

export async function pollDeviceToken(
  deviceCode: string,
  clientId?: string,
  clientSecret?: string,
): Promise<OAuthToken | null> {
  const data = new URLSearchParams({
    grant_type: 'device_code',
    code: deviceCode,
    client_id: clientId || DEFAULT_CLIENT_ID,
    client_secret: clientSecret || DEFAULT_CLIENT_SECRET,
  });

  const response = await fetch(`${OAUTH_BASE_URL}/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: data.toString(),
  });

  if (response.status === 400) {
    const error = await response.json();
    if (error.error === 'authorization_pending') {
      return null; // пользователь ещё не подтвердил
    }
    throw new Error(`OAuth error: ${error.error}`);
  }

  if (!response.ok) {
    throw new Error(`Token request failed: ${response.status}`);
  }
  return response.json();
}

export async function deviceAuth(
  onCode: (code: DeviceCode) => void | Promise<void>,
  options?: {
    pollInterval?: number;
    timeout?: number;
    shouldCancel?: () => boolean;
    deviceId?: string;
    deviceName?: string;
    clientId?: string;
    clientSecret?: string;
  },
): Promise<OAuthToken> {
  const code = await requestDeviceCode(
    options?.deviceId,
    options?.deviceName,
    options?.clientId,
  );

  await onCode(code);

  const interval = (options?.pollInterval ?? code.interval) * 1000; // в мс
  const total = (options?.timeout ?? code.expires_in) * 1000;
  const deadline = Date.now() + total;

  while (true) {
    if (options?.shouldCancel?.()) {
      throw new Error('cancelled by caller');
    }

    const token = await pollDeviceToken(
      code.device_code,
      options?.clientId,
      options?.clientSecret,
    );

    if (token) {
      return token;
    }

    if (Date.now() >= deadline) {
      throw new Error(
        `timed out after ${total / 1000}s waiting for user confirmation`,
      );
    }

    await new Promise<void>(resolve => setTimeout(resolve, interval));
  }
}
