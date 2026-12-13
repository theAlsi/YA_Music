import { createStyles } from '@shared/theme';

export const useStyles = createStyles(({ colors, radii, fonts }) => ({
  wrapper: {
    borderRadius: radii.border,
    backgroundColor: colors.bg_surface,
    flex: 1,
    padding: radii.border,
    experimental_backgroundImage: colors.linear_gradient_3,
  },
  wrapperItem: {
    flex: 1,
  },
  title: {
    color: colors.text_secondary,
    fontWeight: 'bold',
    fontSize: fonts.size,
  },
}));
