import React, { useMemo } from 'react';

import { Text, View } from 'react-native';

import { useLoadPopularTracks } from '@features/load-popular-tracks';

import { TracksFlatList } from '@widgets/tracks-flat-list';

import { useStyles } from './PopularTracks.styles';

const PopularTracksComponent = () => {
  const styles = useStyles();

  const { track, popularTracks } = useLoadPopularTracks();

  const indexToScroll = useMemo(
    () => popularTracks.findIndex(item => item.id === track?.id),
    [track, popularTracks],
  );

  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>Популярные треки</Text>

      <TracksFlatList
        isIndex
        indexToScroll={indexToScroll}
        tracks={popularTracks}
      />
    </View>
  );
};

export const PopularTracks = React.memo(PopularTracksComponent);
