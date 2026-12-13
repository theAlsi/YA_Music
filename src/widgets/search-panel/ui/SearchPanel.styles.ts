import { createStyles } from '@shared/theme';

export const useStyles = createStyles(theme => ({
  searchBox: {
    height: theme.indents.base * 2,
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: theme.indents.base / 2,
    backgroundColor: theme.colors.bg_surface_2,
    borderRadius: theme.radii.border,
    marginRight: theme.indents.base,
    gap: 4,
  },
  input: {
    fontSize: 14,
    width: 380,
    borderWidth: 0,
  },
  clear: {
    width: 20,
  },
}));
