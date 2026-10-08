import React from 'react';

import { Image, StyleSheet, Text, View } from 'react-native';

import { SearchPanel } from '@widgets/search-panel';

import {
  BACKGROUND_BASE,
  BACKGROUND_SURFACE,
  COLOR_TEXT_BASE,
} from '@shared/theme';
import { SearchItem } from '@shared/types';

interface WindowTitleProps {
  onQueryResult: (result: SearchItem[]) => void;
}

const WindowTitleComponent = ({ onQueryResult }: WindowTitleProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.wrapperTitle}>
        <Image
          source={require('@shared/assets/logo.png')}
          style={styles.image}
        />

        <Text style={styles.textTitle}>YA Music</Text>
      </View>

      <SearchPanel onQueryResult={onQueryResult} />
    </View>
  );
};

export const WindowTitle = React.memo(WindowTitleComponent);

const styles = StyleSheet.create({
  container: {
    height: 40,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 90,
    flexDirection: 'row',
    experimental_backgroundImage: `linear-gradient(135deg, ${BACKGROUND_BASE}, ${BACKGROUND_SURFACE})`,
  },
  wrapperTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    height: '100%',
  },
  image: {
    width: 36,
    height: 36,
  },
  textTitle: {
    color: COLOR_TEXT_BASE,
    fontWeight: 'bold',
  },
});
