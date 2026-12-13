import React from 'react';

import { FlatList, Text, View } from 'react-native';

import Icon from 'react-native-vector-icons/Ionicons';

import { TrackListItem } from '@widgets/track-list-item';

import { useTheme } from '@shared/theme';
import { Track } from '@shared/types';

import { useTrackStyles } from './SearchOverlay.styles';

interface TracksProps {
  tracks: Track[];
}

const TracksComponent = ({ tracks }: TracksProps) => {
  const styles = useTrackStyles();
  const { colors } = useTheme();

  return (
    <View style={styles.wrapper}>
      <View style={styles.wrapperTitle}>
        <Icon name="musical-notes-outline" size={20} color={colors.text_base} />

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
