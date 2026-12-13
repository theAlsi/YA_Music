import React, { useEffect, useRef } from 'react';

import { FlatList, View } from 'react-native';

import { useLoadTracks } from '@features/load-tracks';

import { TrackListItem } from '@widgets/track-list-item';

import { useTheme } from '@shared/theme';
import { Track } from '@shared/types';

import { useStyles } from './TrackList.styles';

const TrackListComponent = () => {
  const styles = useStyles();
  const { size } = useTheme();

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
          length: size.height_track_item,
          offset: size.height_track_item * index,
          index,
        })}
      />
    </View>
  );
};

export const TrackList = React.memo(TrackListComponent);
