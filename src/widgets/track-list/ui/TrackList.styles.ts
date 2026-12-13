import { createStyles } from '@shared/theme';

export const useStyles = createStyles(({ colors, radii }) => ({
  trackList: {
    width: 400,
    backgroundColor: colors.bg_surface,
    borderRadius: radii.border,
  },
}));
