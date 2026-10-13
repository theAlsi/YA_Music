import React from 'react';

import { FlatList, StyleSheet, Text, View } from 'react-native';

import Icon from 'react-native-vector-icons/Ionicons';

import { TrackListItem } from '@widgets/track-list-item';

import { COLOR_TEXT_BASE } from '@shared/theme';
import { Track } from '@shared/types';

interface TracksProps {
  tracks: Track[];
}

const TracksComponent = ({ tracks }: TracksProps) => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.wrapperTitle}>
        <Icon name="musical-notes-outline" size={20} color={COLOR_TEXT_BASE} />

        <Text style={styles.textTitle}>Треки</Text>
      </View>

      <FlatList
        data={tracks}
        showsVerticalScrollIndicator={false}
        keyExtractor={item => item.id}
        renderItem={({ item, index }) => (
          <TrackListItem
            index={index + 1}
            track={item}
            isSaveCurrentTrack={false}
          />
        )}
      />
    </View>
  );
};

export const Tracks = React.memo(TracksComponent);

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    paddingRight: 16,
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
