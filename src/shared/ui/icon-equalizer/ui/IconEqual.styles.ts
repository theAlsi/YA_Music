import { createStyles } from '@shared/theme';

export const useBarStyles = createStyles(({ colors }) => ({
  line: {
    backgroundColor: colors.text_secondary,
    alignSelf: 'flex-end',
  },
}));

export const useIconStyles = createStyles(({ colors }) => ({
  wrap: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  line: {
    backgroundColor: colors.text_secondary,
    alignSelf: 'flex-end',
  },
}));
