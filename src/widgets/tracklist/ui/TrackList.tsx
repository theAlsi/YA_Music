import { useEffect, useRef } from 'react';

import { FlatList, StyleSheet, View } from 'react-native';

import { useLoadTracks } from '@features/load-tracks';

import { BACKGROUND_SURFACE } from '@shared/theme';
import { Track } from '@shared/types';

import { TrackListItem } from './TrackListItem';

export function TrackList() {
  const { track, tracks } = useLoadTracks();

  const trackListRef = useRef<FlatList<Track>>(null);

  useEffect(() => {
    if (track) {
      trackListRef.current?.scrollToItem({
        item: track,
        animated: true,
        viewPosition: 0,
      });
    }
  }, [track]);

  return (
    <View style={styles.tracklist}>
      <FlatList
        ref={trackListRef}
        data={tracks}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => <TrackListItem track={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  tracklist: {
    width: 300,
    backgroundColor: BACKGROUND_SURFACE,
    borderRadius: 16,
  },
});
