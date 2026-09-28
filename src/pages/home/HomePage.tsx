import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { useLoadPlaylist } from '@features/load-playlists';

import { Equalizer } from '@widgets/equalizer';
import { PlayPanel } from '@widgets/play-panel';
import { PlayList } from '@widgets/playlist';

import { BACKGROUND_BASE } from '@shared/theme';

export function HomePage() {
  const { playlists, isLoading, error } = useLoadPlaylist();

  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>{error.message}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {playlists.length && <PlayList playlist={playlists[0]} />}

      <View style={styles.wrapperAdditional}>
        <View style={styles.fullInform} />

        <Equalizer />

        <PlayPanel />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: BACKGROUND_BASE,
    padding: 16,
    gap: 16,
  },
  wrapperAdditional: {
    flex: 1,
    gap: 16,
  },
  fullInform: {
    flex: 1,
    backgroundColor: '#282c34',
    borderRadius: 16,
  },
  error: {
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
    padding: 16,
  },
});
