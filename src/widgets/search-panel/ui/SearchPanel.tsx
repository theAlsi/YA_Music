import React, { useEffect } from 'react';

import { TextInput, View } from 'react-native';

import Icon from 'react-native-vector-icons/Ionicons';

import { useSearch } from '@features/search';

import { useTheme } from '@shared/theme';
import { SearchItem } from '@shared/types';
import { IconButton } from '@shared/ui';

import { useStyles } from './SearchPanel.styles';

interface SearchPanelProps {
  onQueryResult: (result: SearchItem[]) => void;
}

const SearchPanelComponent = ({ onQueryResult }: SearchPanelProps) => {
  const styles = useStyles();
  const { colors, indents } = useTheme();

  const { resultQuery, query, setQuery, onClearQuery } = useSearch();

  useEffect(() => {
    onQueryResult(resultQuery);
  }, [resultQuery]);

  return (
    <View style={styles.searchBox}>
      <Icon
        name="search-outline"
        size={indents.base}
        color={colors.text_secondary}
      />

      <TextInput
        style={styles.input}
        placeholder="Поиск музыки, исполнителей, альбомов..."
        numberOfLines={1}
        value={query}
        onChangeText={setQuery}
        clearButtonMode="while-editing" // Кнопка очистки (iOS/macOS стиль)
      />

      {query.length > 0 ? (
        <IconButton
          name="close-circle-outline"
          color={colors.color_active}
          size={20}
          onPress={onClearQuery}
        />
      ) : (
        <View style={styles.clear} />
      )}
    </View>
  );
};

export const SearchPanel = React.memo(SearchPanelComponent);
