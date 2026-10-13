import React, { useEffect, useRef } from 'react';

import { FlatList, StyleSheet, View } from 'react-native';

import { useLoadTracks } from '@features/load-tracks';

import { TrackListItem } from '@widgets/track-list-item';

import { BACKGROUND_SURFACE, HEIGHT_TRACK_ITEM } from '@shared/theme';
import { Track } from '@shared/types';

const TrackListComponent = () => {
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
    <View style={styles.trackList}>
      <FlatList
        ref={trackListRef}
        showsVerticalScrollIndicator={false}
        data={tracks}
        keyExtractor={item => `${item.id}:${item.albums?.[0]?.id}`}
        renderItem={({ item }) => <TrackListItem track={item} />}
        getItemLayout={(_data, index) => ({
          length: HEIGHT_TRACK_ITEM,
          offset: HEIGHT_TRACK_ITEM * index,
          index,
        })}
      />
    </View>
  );
};

export const TrackList = React.memo(TrackListComponent);

const styles = StyleSheet.create({
  trackList: {
    width: 400,
    backgroundColor: BACKGROUND_SURFACE,
    borderRadius: 16,
  },
});
