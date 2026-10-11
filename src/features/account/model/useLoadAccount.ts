import { useCallback, useEffect, useRef, useState } from 'react';

import { Alert, Linking } from 'react-native';

import { useShallow } from 'zustand/shallow';

import { useMusicStore } from '@entities/music';

import { deviceAuth, DeviceCode, getAccountSettings } from '@shared/api';
import { useApi } from '@shared/lib';
import { loadToken, saveToken } from '@shared/storage';

interface UseLoadAccount {
  isAuthored: boolean;
  userCode: string | null;
  status: string;
  startAuthScreen: () => Promise<void>;
}

export const useLoadAccount = (): UseLoadAccount => {
  const mountedRef = useRef(true);

  const [isAuthored, setIsAuthored] = useState(true);

  const [userCode, setUserCode] = useState<string | null>(null);

  const [status, setStatus] = useState('');

  const { run: getAccount } = useApi(getAccountSettings);

  const { setUserId } = useMusicStore(
    useShallow(s => ({
      setUserId: s.setUserId,
    })),
  );

  const loadAccount = useCallback(async () => {
    try {
      const account = await getAccount();

      if (!mountedRef.current || !account) return;

      const uid = account.result.uid;

      if (!uid) return;

      setUserId(uid);
    } catch (err) {
      console.error(err);
    }
  }, []);

  const startAuth = useCallback(async () => {
    const token = await loadToken();

    if (!token) {
      setIsAuthored(false);
      return;
    }

    await loadAccount();
  }, [loadToken]);

  const startAuthScreen = useCallback(async () => {
    try {
      const token = await deviceAuth(
        async (code: DeviceCode) => {
          setUserCode(code.user_code);
          setStatus('Перейдите по ссылке и введите код');
          await Linking.openURL(code.verification_url); // обычно https://ya.ru/device
        },
        {
          pollInterval: 2, // можно не указывать, возьмётся из ответа сервера
          timeout: 300,
          shouldCancel: () => false, // можно привязать к кнопке отмены
        },
      );

      // Сохраняем токен в Keychain
      await saveToken(token.access_token);
      setStatus('Успешно! Токен сохранён.');

      startAuth();
    } catch (e: any) {
      Alert.alert('Ошибка авторизации', e.message);
      setStatus('Ошибка: ' + e.message);
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;

    startAuth();

    return () => {
      mountedRef.current = false;
    };
  }, []);

  return {
    isAuthored,
    userCode,
    status,
    startAuthScreen,
  };
};
