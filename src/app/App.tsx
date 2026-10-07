import { StrictMode } from 'react';

import { SafeAreaProvider } from 'react-native-safe-area-context';

import { usePlay } from '@features/player';

import { HomePage } from '@pages/home';

import { PlayerProvider } from '@shared/player-context';

function PlayManager() {
  usePlay();

  return null;
}

export function App() {
  return (
    <StrictMode>
      <SafeAreaProvider>
        <PlayerProvider>
          <PlayManager />

          <HomePage />
        </PlayerProvider>
      </SafeAreaProvider>
    </StrictMode>
  );
}
