import { createMMKV } from 'react-native-mmkv';
import type { StateStorage } from 'zustand/middleware/persist';

export const storage = createMMKV({
  id: 'com.iptvplayer.storage',
});

/**
 * Адаптер, совместимый с zustand persist middleware.
 * Использует MMKV как бэкенд для персистентного хранения.
 */
export const mmkvStorage: StateStorage = {
  getItem: (key: string): string | null => storage.getString(key) ?? null,

  setItem: (key: string, value: string): void => {
    storage.set(key, value);
  },

  removeItem: (key: string): void => {
    storage.remove(key);
  },
};

export const getFieldFromStorage = async <T>(
  field: string,
): Promise<T | null> => {
  const raw = await mmkvStorage.getItem('ya-player-storage');

  if (!raw) return null;

  const data = JSON.parse(raw);
  return data.state[field] ?? null;
};
