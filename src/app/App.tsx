import { SafeAreaProvider } from 'react-native-safe-area-context';

import { usePlay } from '@features/player';

import { HomePage } from '@pages/home';

function PlayManager() {
  usePlay();

  return null;
}

export function App() {
  return (
    <SafeAreaProvider>
      <PlayManager />
      <HomePage />
    </SafeAreaProvider>
  );
}
