// OverlayProvider.tsx
import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react';

import { OverlayContextValue, OverlayItem } from '../types';
import { OverlayHost } from './OverlayHost';

const OverlayContext = createContext<OverlayContextValue | null>(null);

export function useOverlay() {
  const ctx = useContext(OverlayContext);
  if (!ctx) throw new Error('useOverlay must be used within <OverlayProvider>');
  return ctx;
}

export function OverlayProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<OverlayItem[]>([]);
  const counter = useRef(0);

  const hide = useCallback((id: string) => {
    setItems(prev => prev.filter(it => it.id !== id));
  }, []);

  const hideAll = useCallback(() => setItems([]), []);

  const show = useCallback<OverlayContextValue['show']>(item => {
    const id = `overlay-${++counter.current}`;
    setItems(prev => [...prev, { ...item, id }]);
    return id;
  }, []);

  const value = useMemo(() => ({ show, hide, hideAll }), [show, hide, hideAll]);

  return (
    <OverlayContext.Provider value={value}>
      {children}

      {items.map(item => (
        <OverlayHost
          key={item.id}
          item={item}
          onClose={() => {
            item.onClose?.();
            hide(item.id);
          }}
        />
      ))}
    </OverlayContext.Provider>
  );
}
