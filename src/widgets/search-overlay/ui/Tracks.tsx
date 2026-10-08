import React, { useMemo } from 'react';

import { FlatList, StyleSheet, Text, View } from 'react-native';

import Icon from 'react-native-vector-icons/Ionicons';

import { TrackListItem } from '@widgets/track-list-item';

import { COLOR_TEXT_BASE } from '@shared/theme';
import { SearchItem, SearchItemTypes } from '@shared/types';

interface TracksProps {
  searchItems: SearchItem[];
}

const TracksComponent = ({ searchItems }: TracksProps) => {
  const tracks = useMemo(
    () => searchItems.filter(item => item.type === SearchItemTypes.Track),
    [searchItems],
  );

  return (
    <View style={styles.wrapper}>
      <View style={styles.wrapperTitle}>
        <Icon name="musical-notes-outline" size={20} color={COLOR_TEXT_BASE} />

        <Text style={styles.textTitle}>Треки</Text>
      </View>

      <FlatList
        data={tracks}
        keyExtractor={item => `${item.track.id}:${item.track.albums?.[0]?.id}`}
        renderItem={({ item, index }) => (
          <TrackListItem index={index + 1} track={item.track} />
        )}
      />
    </View>
  );
};

export const Tracks = React.memo(TracksComponent);

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  wrapperTitle: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    paddingBottom: 16,
  },
  textTitle: {
    color: COLOR_TEXT_BASE,
    fontSize: 20,
  },
});
