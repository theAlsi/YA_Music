import { useCallback, useEffect, useRef, useState } from 'react';

import { useShallow } from 'zustand/shallow';

import { useMusicStore } from '@entities/music';

import { getAccountSettings } from '@shared/api';
import { useApi } from '@shared/lib';
import { loadToken } from '@shared/storage';

interface UseLoadAccount {
  isAuthored: boolean;
  startAuth: () => void;
}

export const useLoadAccount = (): UseLoadAccount => {
  const mountedRef = useRef(true);

  const [isAuthored, setIsAuthored] = useState(true);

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

  useEffect(() => {
    mountedRef.current = true;

    startAuth();

    return () => {
      mountedRef.current = false;
    };
  }, []);

  return {
    isAuthored,
    startAuth,
  };
};
