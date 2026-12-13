import React, { createContext, useContext, useMemo } from 'react';

import { ThemeConstant } from './constants';

type Theme = typeof ThemeConstant;

const ThemeContext = createContext<{ theme: Theme } | null>(null);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const value = useMemo(
    () => ({
      theme: ThemeConstant,
    }),
    [],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);

  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');

  return ctx.theme;
};
