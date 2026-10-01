import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { useMusicStore } from '@entities/music';

import { VLCVideo } from '@shared/native';
import { BACKGROUND_SURFACE, COLOR_TEXT_SECONDARY } from '@shared/theme';

import { ArtistItem } from './ArtistItem';

const ArtistsComponent = () => {
  const track = useMusicStore(s => s.currentTrack);

  const urlVideo = track?.backgroundVideoUri || null;

  console.log('Track', track, urlVideo);

  return (
    <View style={styles.wrapper}>
      {urlVideo && (
        <View style={styles.wrapperVideo}>
          <VLCVideo source={urlVideo} style={styles.video} />
        </View>
      )}
      {!urlVideo && (
        <View style={styles.wrapperArtists}>
          <Text style={styles.title}>Исполнители</Text>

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
    borderRadius: 16,
    flexWrap: 'wrap',
    borderWidth: 2,
    flexDirection: 'column',
  },
  wrapperArtists: {
    flex: 1,
    padding: 16,
  },
  wrapperVideo: {
    flex: 1,
    width: '100%',
    height: '100%',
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
