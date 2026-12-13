import React from 'react';

import { View } from 'react-native';

import { useMusicStore } from '@entities/music';

import { VLCVideo } from '@shared/native';

import { ArtistItem } from './ArtistItem';
import { useArtistsStyles } from './Artists.styles';

const ArtistsComponent = () => {
  const styles = useArtistsStyles();

  const track = useMusicStore(s => s.playingTrack);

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
