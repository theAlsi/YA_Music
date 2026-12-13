import { useEffect, useMemo, useState } from 'react';

import { View } from 'react-native';

import { useLoadAccount } from '@features/account';
import { usePlayerPanel } from '@features/player-panel';
import { useLoadPlaylist } from '@features/playlists';

import { Album } from '@widgets/album';
import { Artists } from '@widgets/artist';
import { AuthScreen } from '@widgets/auth-screen';
import { Equalizer } from '@widgets/equalizer';
import { PlayPanel } from '@widgets/play-panel';
import { PlayList } from '@widgets/playlist';
import { PopularTracks } from '@widgets/popular-tracks';
import { Rotors } from '@widgets/rotor';
import { SearchOverlay } from '@widgets/search-overlay';
import { TrackList } from '@widgets/track-list';
import { WindowTitle } from '@widgets/window-title';

import { useAnchorOverlay } from '@shared/lib';
import { Layout, SearchItem } from '@shared/types';

import { useStyles } from './HomePage.styles';

export function HomePage() {
  const styles = useStyles();

  const [layout, setLayout] = useState<Layout>({ width: 0, height: 0 });

  const { isAuthored, startAuth } = useLoadAccount();

  const { open } = useAnchorOverlay();

  const {
    playlists,
    currentPlaylistIndex,
    onLoadPlaylist,
    onLoadPlaylists,
    onRefreshPlaylist,
  } = useLoadPlaylist();

  const { isNotTrack, track, urlTrack, isLiked, onLikeClick, onChangeTrack } =
    usePlayerPanel();

  const [query, setQuery] = useState<SearchItem[]>([]);

  useEffect(() => {
    if (isAuthored) return;

    open(({ close }) => <AuthScreen onClose={close} />, {
      closeOnOutsidePress: false,
      onClose: () => startAuth(),
    });
  }, [isAuthored]);

  const isMiddleSize = useMemo(() => layout.height < 900, [layout]);

  const handleLikeClicked = async (isLike: boolean, position: number) => {
    await onLikeClick(isLike, position);

    onRefreshPlaylist();
  };

  return (
    <View
      style={styles.window}
      onLayout={event => setLayout(event.nativeEvent.layout)}
    >
      <WindowTitle onQueryResult={setQuery} />

      <View style={styles.container}>
        <TrackList />

        <View style={styles.wrapperAdditional}>
          <Rotors />

          <PlayList
            playlists={playlists}
            currentPlaylistIndex={currentPlaylistIndex}
            onLoadPlaylist={onLoadPlaylist}
            onLoadPlaylists={onLoadPlaylists}
          />

          <View style={styles.wrapperCenter}>
            <View style={styles.wrapperLeft}>
              <PopularTracks />

              {!isMiddleSize && <Album />}
            </View>

            <Artists />
          </View>

          <Equalizer layout={layout} />

          <PlayPanel
            track={track}
            urlTrack={urlTrack}
            isLiked={isLiked}
            isNotTrack={isNotTrack}
            onLikeClick={handleLikeClicked}
            onChangeTrack={onChangeTrack}
          />
        </View>

        {query && query.length > 0 && (
          <SearchOverlay searchItems={query} onClose={() => setQuery([])} />
        )}
      </View>
    </View>
  );
}
