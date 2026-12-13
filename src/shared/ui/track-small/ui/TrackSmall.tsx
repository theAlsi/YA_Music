import { useMemo } from 'react';

import { Image, Text, View } from 'react-native';

import { useTheme } from '@shared/theme';
import { Track } from '@shared/types';

import { useStyles } from './TrackSmall.styles';

interface TrackSmallProps {
  track: Track | null;
  isOneLineTitle?: boolean;
}

export function TrackSmall({ track, isOneLineTitle = true }: TrackSmallProps) {
  const styles = useStyles();
  const { size } = useTheme();

  const avatar = useMemo(
    () => `https://${track?.coverUri?.replace('%%', size.avatar)}`,
    [track?.coverUri],
  );

  const titleProps = isOneLineTitle
    ? ({
        numberOfLines: 1,
        ellipsizeMode: 'tail' as const,
      } as const)
    : {};

  return (
    <View style={styles.wrapperInform}>
      <View style={styles.wrapperAvatar}>
        <Image source={{ uri: avatar }} style={styles.avatar} />
      </View>

      <View style={styles.wrapperText}>
        <Text style={styles.text} {...titleProps}>
          {track?.title}
        </Text>

        <Text style={styles.textArtist} {...titleProps}>
          {track?.artists?.[0]?.name}
        </Text>
      </View>
    </View>
  );
}
