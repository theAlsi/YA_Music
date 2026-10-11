import { useCallback, useEffect, useRef } from 'react';

import { useShallow } from 'zustand/shallow';

import { useMusicStore } from '@entities/music';

import { getAccountSettings } from '@shared/api';
import { useApi } from '@shared/lib';

export const useLoadAccount = () => {
  const mountedRef = useRef(true);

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

  useEffect(() => {
    mountedRef.current = true;
    loadAccount();

    return () => {
      mountedRef.current = false;
    };
  }, []);
};
