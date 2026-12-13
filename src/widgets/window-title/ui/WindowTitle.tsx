import React from 'react';

import { Image, Text, View } from 'react-native';

import { SearchPanel } from '@widgets/search-panel';

import { SearchItem } from '@shared/types';

import { useStyles } from './WindowTitle.styles';

interface WindowTitleProps {
  onQueryResult: (result: SearchItem[]) => void;
}

const WindowTitleComponent = ({ onQueryResult }: WindowTitleProps) => {
  const styles = useStyles();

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
