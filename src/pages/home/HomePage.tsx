import { useState } from 'react';

import { StyleSheet, View } from 'react-native';

import { useLoadPlaylist } from '@features/load-playlists';
import { usePlayerPanel } from '@features/player-panel';

import { Album } from '@widgets/album';
import { Artists } from '@widgets/artist';
import { Equalizer } from '@widgets/equalizer';
import { PlayPanel } from '@widgets/play-panel';
import { PlayList } from '@widgets/playlist';
import { Rotors } from '@widgets/rotor';
import { TrackList } from '@widgets/tracklist';

import { BACKGROUND_BASE } from '@shared/theme';

export function HomePage() {
  const [widthEqualizer, setWidthEqualizer] = useState(0);

  const { playlists, currentPlaylistIndex, onLoadPlaylist, onRefrashPlaylist } =
    useLoadPlaylist();

  const { isNotTrack, track, urlTrack, isLiked, onLikeClick, onChangeTrack } =
    usePlayerPanel();

  const handleLikeClicked = async (isLike: boolean) => {
    await onLikeClick(isLike);

    onRefrashPlaylist();
  };

  return (
    <View style={styles.container}>
      <TrackList />

      <View style={styles.wrapperAdditional}>
        <Rotors />

        <PlayList
          playlists={playlists}
          currentPlaylistIndex={currentPlaylistIndex}
          onLoadPlaylist={onLoadPlaylist}
        />

        <View style={styles.wrapperCenter}>
          <View style={styles.wrapperLeft}>
            <Album width={widthEqualizer} />

            <Equalizer
              onLayout={e => setWidthEqualizer(e.nativeEvent.layout.width)}
            />
          </View>

          <Artists />
        </View>

        <PlayPanel
          track={track}
          urlTrack={urlTrack}
          isLiked={isLiked}
          isNotTrack={isNotTrack}
          onLikeClick={handleLikeClicked}
          onChangeTrack={onChangeTrack}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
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
  },
  error: {
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
    padding: 16,
  },
});
