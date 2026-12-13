import React, { useEffect, useMemo, useRef, useState } from 'react';

import { Animated, Pressable, View } from 'react-native';

import { SearchItem, SearchItemTypes, Track } from '@shared/types';

import { Albums } from './Albums';
import { Header } from './Header';
import { Playlists } from './Playlists';
import { useStyles } from './SearchOverlay.styles';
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
  const styles = useStyles();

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
