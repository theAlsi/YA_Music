import React, { useEffect, useRef } from 'react';

import { FlatList, ListRenderItem, StyleSheet, View } from 'react-native';

import { TrackListItem } from '@widgets/track-list-item';

import { useTheme } from '@shared/theme';

interface TracksFlatListProps<ItemT = any> {
  tracks: ItemT[];
  indexToScroll?: number;
  isIndex?: boolean;
  isSaveCurrentTrack?: boolean;
  keyIndex?: string;
  renderItem?: ListRenderItem<ItemT> | null | undefined;
}

const TracksFlatListComponent = <ItemT,>({
  tracks,
  indexToScroll,
  isIndex = false,
  isSaveCurrentTrack = false,
  renderItem,
  keyIndex = 'id',
}: TracksFlatListProps<ItemT>) => {
  const { size } = useTheme();

  const refTrackList = useRef<FlatList<ItemT>>(null);

  useEffect(() => {
    if (indexToScroll && tracks.length > 0) {
      refTrackList.current?.scrollToIndex({
        index: indexToScroll >= 0 ? indexToScroll : 0,
        animated: true,
        viewPosition: 0,
      });
    }
  }, [tracks, indexToScroll]);

  return (
    <FlatList
      ref={refTrackList}
      showsVerticalScrollIndicator={false}
      data={tracks}
      keyExtractor={(item: any) => item[keyIndex]}
      renderItem={
        renderItem
          ? renderItem
          : ({ item, index }) => (
              <View style={styles.wrapperItem}>
                <TrackListItem
                  track={item as any}
                  index={isIndex ? index + 1 : undefined}
                  isSaveCurrentTrack={isSaveCurrentTrack}
                />
              </View>
            )
      }
      getItemLayout={(_data, index) => ({
        length: size.height_track_item,
        offset: size.height_track_item * index,
        index,
      })}
    />
  );
};

export const TracksFlatList = React.memo(
  TracksFlatListComponent,
) as typeof TracksFlatListComponent;

const styles = StyleSheet.create({
  wrapperItem: {
    flex: 1,
  },
});
