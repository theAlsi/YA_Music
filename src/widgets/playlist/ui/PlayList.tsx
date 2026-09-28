import { useMemo } from 'react';

import { FlatList, StyleSheet, View } from 'react-native';

import { useLoadPlaylist } from '@features/load-playlists';

import { BACKGROUND_SURFACE } from '@shared/theme';

import { PlayListItem } from './PlayListItem';
import { PlayListItemsProps } from '../types';

export function PlayList() {
  const { playlists } = useLoadPlaylist();

  //   console.log(playlists);
  const playlistsItem = useMemo(() => {
    const items = playlists.map<PlayListItemsProps>(list => ({
      id: list.uid,
      title: list.title,
      countTracks: list?.tracks?.length ?? 0,
      ogImage: list?.ogImage,
    }));

    return [...items, { id: 0, title: 'Создать плейлист' }];
  }, [playlists]);

  return (
    <View style={styles.playlist}>
      <FlatList
        horizontal
        data={playlistsItem}
        renderItem={({ item }) => <PlayListItem playlist={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  playlist: {
    backgroundColor: BACKGROUND_SURFACE,
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 12,
    height: 130,
    flexDirection: 'row',
  },
  wrapperAdd: {
    height: '100%',
    aspectRatio: 1 / 1,
    borderWidth: 1,
  },
});
