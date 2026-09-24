import { useCallback, useEffect, useRef, useState } from 'react';

type ServiceFn<T, TArgs extends unknown[]> = (
  signal: AbortSignal,
  ...args: TArgs
) => Promise<T>;

interface Options<T> {
  immediate?: boolean;
  onSuccess?: (data: T) => void;
  onError?: (e: Error) => void;
}

export function useApi<T, TArgs extends unknown[] = []>(
  service: ServiceFn<T, TArgs>,
  { immediate = false, onSuccess, onError }: Options<T> = {},
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const ctrlRef = useRef<AbortController | null>(null);
  const aliveRef = useRef(true);
  const serviceRef = useRef(service);
  serviceRef.current = service;

  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
      ctrlRef.current?.abort();
    };
  }, []);

  const run = useCallback(
    async (...args: TArgs): Promise<T | null> => {
      ctrlRef.current?.abort();
      const ctrl = new AbortController();
      ctrlRef.current = ctrl;

      setLoading(true);
      setError(null);

      try {
        const result = await serviceRef.current(ctrl.signal, ...args);

        if (!aliveRef.current || ctrl.signal.aborted) return null;

        setData(result);
        onSuccess?.(result);

        return result;
      } catch (e) {
        if (ctrl.signal.aborted) return null;

        const err = e instanceof Error ? e : new Error('API error');

        if (aliveRef.current) setError(err);

        onError?.(err);
        return null;
      } finally {
        if (aliveRef.current && ctrlRef.current === ctrl) {
          setLoading(false);
          ctrlRef.current = null;
        }
      }
    },
    [onSuccess, onError],
  );

  const cancel = useCallback(() => ctrlRef.current?.abort(), []);

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!immediate) return;

    run(...([] as unknown as TArgs));
  }, [immediate]);

  return { data, error, loading, run, cancel, reset };
}
