import { createStyles } from '@shared/theme';

export const useStyles = createStyles(({ colors, radii }) => ({
  overlay: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  backdrop: {
    backgroundColor: 'rgba(0, 0, 0, 0.18)',
  },

  content: {
    position: 'absolute',
    backgroundColor: colors.bg_surface,
    borderRadius: radii.border,
    boxShadow:
      '0px 20px 60px rgba(0, 0, 0, 0.50), 0px 0px 30px rgba(79, 140, 255, 0.06)',
  },

  opacityZero: {
    opacity: 0,
  },
}));
