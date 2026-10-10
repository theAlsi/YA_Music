import React, { useEffect, useMemo, useRef, useState } from 'react';

import { Animated, Pressable, StyleSheet, View } from 'react-native';

import { BACKGROUND_SURFACE, COLOR_BUTTON, RADIUS_PANEL } from '@shared/theme';
import { SearchItem, SearchItemTypes, Track } from '@shared/types';

import { Albums } from './Albums';
import { Header } from './Header';
import { Playlists } from './Playlists';
import { Tracks } from './Tracks';

interface SearchOverlayProps {
  searchItems: SearchItem[];
  onClose: () => void;
}

interface ArrayTracks {
  id: string;
  tracks: Track[];
}

const SearchOverlayComponent = ({
  searchItems,
  onClose,
}: SearchOverlayProps) => {
  const [arrayTracks, setArrayTracks] = useState<ArrayTracks[]>([]);
  const [indexArrayTracks, setIndexArrayTracks] = useState(0);

  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.97)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 140,
        useNativeDriver: false,
      }),

      Animated.spring(scale, {
        toValue: 1,
        friction: 12,
        tension: 120,
        useNativeDriver: false,
      }),
    ]).start();
  }, []);

  useEffect(() => {
    const searchTracks = searchItems
      .filter(item => item.type === SearchItemTypes.Track)
      .map(item => item.track);

    setArrayTracks([
      {
        id: 'query',
        tracks: searchTracks,
      },
    ]);
    setIndexArrayTracks(0);
  }, [searchItems]);

  const isDisabledBack = useMemo(
    () => indexArrayTracks <= 0,
    [indexArrayTracks, arrayTracks],
  );

  const isDisabledForward = useMemo(
    () => indexArrayTracks >= arrayTracks.length - 1,
    [indexArrayTracks, arrayTracks],
  );

  const activeCollection = useMemo(
    () => arrayTracks[indexArrayTracks],
    [indexArrayTracks, arrayTracks],
  );

  const handleClick = (item: { id: string; tracks: Track[] } | null) => {
    const foundIndex = arrayTracks.findIndex(track => track.id === item?.id);

    if (foundIndex !== -1) {
      setIndexArrayTracks(foundIndex);

      return;
    }

    if (!item) return;

    const newArray = [...arrayTracks, item];
    setArrayTracks(newArray);
    setIndexArrayTracks(newArray.length - 1);
  };

  const handleClickChevron = (isForward: boolean) => {
    if (arrayTracks.length <= 1) return;

    const refTrackIndex = isForward
      ? indexArrayTracks + 1
      : indexArrayTracks - 1;

    const newTrack =
      refTrackIndex < 0
        ? arrayTracks.length - 1
        : refTrackIndex >= arrayTracks.length
        ? 0
        : refTrackIndex;

    setIndexArrayTracks(newTrack);
  };

  return (
    <View style={styles.overlay}>
      <Pressable style={styles.backdrop} onPress={onClose} />

      <Animated.View
        style={[
          styles.popover,
          {
            opacity,
            transform: [{ scale }],
          },
        ]}
      >
        <Header
          isDisabledBack={isDisabledBack}
          isDisabledForward={isDisabledForward}
          onClickChevron={handleClickChevron}
          onClose={onClose}
        />

        <View style={styles.content}>
          <Tracks tracks={activeCollection?.tracks || []} />

          <View style={styles.columnRight}>
            <Albums
              activeIndex={activeCollection?.id}
              searchItems={searchItems}
              onClick={handleClick}
            />

            <Playlists
              activeIndex={activeCollection?.id}
              searchItems={searchItems}
              onClick={handleClick}
            />
          </View>
        </View>
      </Animated.View>
    </View>
  );
};

export const SearchOverlay = React.memo(SearchOverlayComponent);

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 1000,
    alignItems: 'center',
  },

  backdrop: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.18)',
  },

  popover: {
    position: 'absolute',
    top: 70,
    width: '80%',
    height: '70%',
    backgroundColor: BACKGROUND_SURFACE,
    borderRadius: RADIUS_PANEL,
    boxShadow:
      '0px 20px 60px rgba(0, 0, 0, 0.50), 0px 0px 30px rgba(79, 140, 255, 0.06)',
  },

  content: {
    flex: 1,
    flexDirection: 'row',
    padding: 16,
    paddingTop: 0,
  },

  columnRight: {
    flex: 1,
    borderLeftWidth: 1,
    borderLeftColor: COLOR_BUTTON,
    paddingHorizontal: 16,
  },
});
