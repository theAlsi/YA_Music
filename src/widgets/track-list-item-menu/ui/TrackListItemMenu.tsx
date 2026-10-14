import React from 'react';

import { StyleSheet, View } from 'react-native';

import { Track } from '@shared/types';
import { ItemMenu } from '@shared/ui';

interface TrackListItemMenuProps {
  track: Track;
  onClose: () => void;
}

const TrackListItemMenuComponent = ({
  track,
  onClose,
}: TrackListItemMenuProps) => {
  const handleDownload = () => {
    console.log(track);

    onClose();
  };

  return (
    <View style={styles.content}>
      <ItemMenu
        id="add-playlist"
        iconName="musical-note-outline"
        text="Добавить в плейлист"
        onPress={() => {}}
      />

      <ItemMenu
        id="download"
        iconName="download-outline"
        text="Скачать трек"
        onPress={handleDownload}
      />
    </View>
  );
};

export const TrackListItemMenu = React.memo(TrackListItemMenuComponent);

const styles = StyleSheet.create({
  content: {
    padding: 8,
    flexDirection: 'column',
    gap: 8,
  },
});
