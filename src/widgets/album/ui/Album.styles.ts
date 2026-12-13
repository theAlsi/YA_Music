import { createStyles } from '@shared/theme';

export const useStyles = createStyles(theme => ({
  wrapper: {
    backgroundColor: theme.colors.bg_surface,
    borderRadius: theme.radii.border,
    padding: theme.indents.base,
    gap: theme.indents.base / 2,
    experimental_backgroundImage: theme.colors.linear_gradient_2,
    flexDirection: 'column',
  },
  title: {
    color: theme.colors.text_secondary,
    fontWeight: 'bold',
    fontSize: theme.fonts.size,
  },
  wrapperList: {
    gap: theme.indents.base,
  },
}));
