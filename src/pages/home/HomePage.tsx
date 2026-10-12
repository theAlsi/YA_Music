import { useEffect, useMemo, useState } from 'react';

import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { useLoadAccount } from '@features/account';
import { usePlayerPanel } from '@features/player-panel';
import { useLoadPlaylist } from '@features/playlists';

import { Album } from '@widgets/album';
import { Artists } from '@widgets/artist';
import { AuthScreen } from '@widgets/auth-screen/ui/AuthScreen';
import { Equalizer } from '@widgets/equalizer';
import { PlayPanel } from '@widgets/play-panel';
import { PlayList } from '@widgets/playlist';
import { PopularTracks } from '@widgets/popular-tracks';
import { Rotors } from '@widgets/rotor';
import { SearchOverlay } from '@widgets/search-overlay';
import { TrackList } from '@widgets/track-list';
import { WindowTitle } from '@widgets/window-title';

import { useAnchorOverlay } from '@shared/lib';
import { BACKGROUND_BASE } from '@shared/theme';
import { SearchItem } from '@shared/types';

export function HomePage() {
  const { height } = useWindowDimensions();

  const {
    playlists,
    currentPlaylistIndex,
    onLoadPlaylist,
    onLoadPlaylists,
    onRefreshPlaylist,
  } = useLoadPlaylist();

  const { isAuthored, startAuth } = useLoadAccount();

  const { open } = useAnchorOverlay();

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

  const isMiddleSize = useMemo(() => height < 900, [height]);

  const handleLikeClicked = async (isLike: boolean) => {
    await onLikeClick(isLike);

    onRefreshPlaylist();
  };

  return (
    <View style={styles.window}>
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

          <Equalizer />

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

const styles = StyleSheet.create({
  window: {
    flex: 1,
    flexDirection: 'column',
  },
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: BACKGROUND_BASE,
    padding: 16,
    gap: 16,
  },
  wrapperCenter: {
    flex: 1,
    flexDirection: 'row',
    gap: 16,
  },
  wrapperAdditional: {
    flex: 1,
    gap: 16,
  },
  wrapperLeft: {
    gap: 16,
    flex: 1,
  },
  error: {
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
    padding: 16,
  },
});
