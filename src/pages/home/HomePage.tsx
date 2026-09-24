import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useLoadPlaylist } from '@features/load-playlists';

export function HomePage() {
  const { playlists, isLoading, error } = useLoadPlaylist();

  console.log(playlists);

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
      <Text style={styles.text}>Плейлистов загружено: {playlists.length}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  error: {
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
    padding: 16,
  },
  text: {
    color: '#000',
  },
});
