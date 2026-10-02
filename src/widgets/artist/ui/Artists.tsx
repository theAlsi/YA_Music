import React from 'react';

import { StyleSheet, View } from 'react-native';

import { useMusicStore } from '@entities/music';

import { VLCVideo } from '@shared/native';
import {
  BACKGROUND_SURFACE,
  COLOR_TEXT_SECONDARY,
  RADIUS_PANEL,
} from '@shared/theme';

import { ArtistItem } from './ArtistItem';

const ArtistsComponent = () => {
  const track = useMusicStore(s => s.currentTrack);

  const urlVideo = track?.backgroundVideoUri || null;

  return (
    <View style={styles.wrapper}>
      {urlVideo && (
        <View style={styles.wrapperVideo}>
          <VLCVideo source={urlVideo} style={styles.video} />
        </View>
      )}
      {!urlVideo && (
        <View style={styles.wrapperArtists}>
          {track &&
            track.artists.length &&
            track.artists.map(artist => (
              <ArtistItem key={artist.id} artist={artist} />
            ))}
        </View>
      )}
    </View>
  );
};

export const Artists = React.memo(ArtistsComponent);

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: BACKGROUND_SURFACE,
    borderRadius: RADIUS_PANEL,
    flexWrap: 'wrap',
    flexDirection: 'column',
  },
  wrapperArtists: {
    flex: 1,
    flexDirection: 'column',
    width: '100%',
    overflow: 'hidden',
    borderRadius: RADIUS_PANEL,
  },
  wrapperVideo: {
    flex: 1,
    width: '100%',
    height: '100%',
    borderRadius: RADIUS_PANEL,
    overflow: 'hidden',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  title: {
    color: COLOR_TEXT_SECONDARY,
    fontWeight: 'bold',
    fontSize: 16,
  },
});
