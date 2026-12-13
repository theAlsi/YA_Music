import { createStyles } from '@shared/theme';

export const useStyles = createStyles(({ colors, indents }) => ({
  container: {
    paddingHorizontal: indents.base,
    width: '100%',
    alignItems: 'center',
    flexDirection: 'row',
  },
  track: {
    height: 4,
    backgroundColor: colors.button,
    borderRadius: 2,
    width: '100%',
    justifyContent: 'center',
  },
  fill: {
    position: 'absolute',
    left: 0,
    height: 4,
    backgroundColor: colors.color_active,
    borderRadius: 2,
  },
  thumb: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.color_active,
  },
}));
