import { FlatList, StyleSheet, View } from 'react-native';

import { BACKGROUND_SURFACE } from '@shared/theme';
import { Playlist } from '@shared/types';

import { PlayListItem } from './PlayListItem';

interface PlayListProps {
  playlist: Playlist;
}

export function PlayList({ playlist }: PlayListProps) {
  return (
    <View style={styles.playlist}>
      <FlatList
        data={playlist.tracks}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => <PlayListItem track={item.track} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  playlist: {
    width: 300,
    backgroundColor: BACKGROUND_SURFACE,
    borderRadius: 16,
  },
});
