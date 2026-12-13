import { createStyles } from '@shared/theme';

export const useStyles = createStyles(({ colors, indents }) => ({
  content: {
    padding: indents.base / 2,
    flexDirection: 'column',
    gap: indents.base / 2,
  },
  playlist: {
    color: colors.text_base,
    borderTopWidth: 1,
    borderTopColor: colors.text_secondary,
    paddingTop: 18,
    paddingLeft: 8,
    fontSize: 14,
  },
  separator: {
    borderTopWidth: 1,
    borderTopColor: colors.text_secondary,
    opacity: 0.3,
    marginBottom: 8,
  },
  wrapperPlaylist: {
    maxHeight: 210,
  },
  danger: {
    color: colors.danger,
  },
}));
