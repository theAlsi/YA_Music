import { createStyles } from '@shared/theme';

export const useStyles = createStyles(({ colors, size }) => ({
  container: {
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    gap: 8,
    paddingVertical: 4,
  },
  track: {
    flex: 1,
    width: 6,
    backgroundColor: colors.button,
    borderRadius: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  thumb: {
    width: 15,
    height: size.thumb_y,
    borderRadius: 10,
    backgroundColor: colors.color_active,
    borderWidth: 2,
    borderColor: colors.text_base,
    position: 'absolute',
    cursor: 'pointer',
  },
  thumbGrad: {
    height: 60,
    width: 6,
    position: 'absolute',
    experimental_backgroundImage: `linear-gradient(0deg,${colors.button} 0%,${colors.color_active} 50%,${colors.button} 100%)`,
  },
  band: {
    color: colors.text_secondary,
    fontSize: 12,
  },
}));
