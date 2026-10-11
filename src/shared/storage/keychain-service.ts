import * as Keychain from 'react-native-keychain';

const KEYCHAIN_SERVICE = 'org.reactjs.native.YAMusic';
const KEYCHAIN_ACCOUNT = 'yandex_music_token';

let cachedToken: string | null = null;

export const saveToken = async (token: string) => {
  try {
    await Keychain.setGenericPassword(KEYCHAIN_ACCOUNT, token, {
      service: KEYCHAIN_SERVICE,
    });
  } catch (error) {
    console.error('Ошибка сохранения токена:', error);
  }
};

export async function loadToken(): Promise<string | null> {
  if (cachedToken) return cachedToken;

  try {
    const credentials = await Keychain.getGenericPassword({
      service: KEYCHAIN_SERVICE,
    });

    if (credentials) {
      cachedToken = credentials.password;
      return cachedToken;
    }

    return null;
  } catch (e) {
    console.error('Keychain error:', e);
    throw e;
  }
}

export function invalidateTokenCache() {
  cachedToken = null;
}
