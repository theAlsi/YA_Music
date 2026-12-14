import React, { useEffect, useMemo } from 'react';

import { Text, View } from 'react-native';

import Icon from 'react-native-vector-icons/Ionicons';

import { useLoadTracksByAlbumId } from '@features/load-tracks';

import { TracksFlatList } from '@widgets/tracks-flat-list';

import { useTheme } from '@shared/theme';
import { SearchItem, SearchItemTypes, Track } from '@shared/types';

import { Item } from './Item';
import { useAlbumStyles } from './SearchOverlay.styles';

interface AlbumsProps {
  searchItems: SearchItem[];
  activeIndex: string;
  onClick: (
    item: {
      id: string;
      tracks: Track[];
    } | null,
  ) => void;
}

const AlbumsComponent = ({
  searchItems,
  activeIndex,
  onClick,
}: AlbumsProps) => {
  const styles = useAlbumStyles();
  const { colors } = useTheme();

  const { tracks, getLoadTracksByAlbumId, onDownloadAlbumById } =
    useLoadTracksByAlbumId();

  const albums = useMemo(
    () =>
      searchItems
        .filter(item => item.type === SearchItemTypes.Album)
        .map(item => item.album),
    [searchItems],
  );

  const indexToScroll = useMemo(
    () => albums.findIndex(item => String(item.id) === activeIndex),
    [albums, activeIndex],
  );

  useEffect(() => {
    onClick(tracks);
  }, [tracks]);

  return (
    <View style={styles.wrapper}>
      <View style={styles.wrapperTitle}>
        <Icon name="albums-outline" size={20} color={colors.text_base} />

        <Text style={styles.textTitle}>Альбомы</Text>
      </View>

      <TracksFlatList
        tracks={albums}
        indexToScroll={indexToScroll}
        renderItem={({ item }) => (
          <Item
            isActive={String(item.id) === activeIndex}
            cover={item?.coverUri}
            title={item.title}
            text={String(item.year)}
            onClick={() => getLoadTracksByAlbumId(item.id)}
            onDownLoad={() => onDownloadAlbumById(item.id)}
          />
        )}
      />
    </View>
  );
};

export const Albums = React.memo(AlbumsComponent);
