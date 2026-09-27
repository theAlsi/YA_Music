import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';

import { VLCPlayerEmitter } from '@shared/native';

import { StatusPlayer } from './types';

interface PlayerProviderProps {
  children: ReactNode;
}

interface PlayerContextType {
  position: number;
  status: StatusPlayer | null;
}

const PlayerContext = createContext<PlayerContextType | null>(null);

export const PlayerProvider: React.FC<PlayerProviderProps> = ({ children }) => {
  const [position, setPosition] = useState(0);
  const [status, setStatus] = useState<StatusPlayer | null>(null);

  useEffect(() => {
    const subTimer = VLCPlayerEmitter.addListener(
      'onPlayerTimeChanged',
      event => {
        setPosition(event.position * 100);
      },
    );

    const subState = VLCPlayerEmitter.addListener(
      'onPlayerStateChanged',
      event => {
        setStatus({
          isPlaying: event.isPlaying,
          duration: event.duration,
        });
      },
    );

    return () => {
      subTimer.remove();
      subState.remove();
    };
  }, []);

  return (
    <PlayerContext.Provider value={{ position, status }}>
      {children}
    </PlayerContext.Provider>
  );
};

export const usePlayer = (): PlayerContextType => {
  const context = useContext(PlayerContext);

  if (context === null) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }

  return context;
};
