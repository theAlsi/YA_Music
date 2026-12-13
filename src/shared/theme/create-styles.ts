import { useMemo } from 'react';

import { StyleSheet } from 'react-native';

import { ThemeConstant } from './constants';
import { useTheme } from './ThemeProvider';

export const createStyles = <T extends StyleSheet.NamedStyles<T>>(
  factory: (theme: typeof ThemeConstant) => T,
) => {
  return function useStyles() {
    const theme = useTheme();

    return useMemo(() => StyleSheet.create(factory(theme)), [theme]);
  };
};
