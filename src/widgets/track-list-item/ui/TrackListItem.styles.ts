import { createStyles } from '@shared/theme';

export const useStyles = createStyles(({ size, indents, radii, colors }) => ({
  playlistItem: {
    flexDirection: 'row',
    height: size.height_track_item,
    paddingVertical: 8,
    paddingLeft: 28,
    paddingRight: indents.base,
    borderRadius: radii.border,
    width: '100%',
    alignItems: 'center',
    overflow: 'hidden',
    backgroundColor: 'transparent',
    cursor: 'pointer',
  },
  duration: {
    color: colors.text_secondary,
  },
  iconEqual: {
    position: 'absolute',
    left: 2,
    color: colors.text_secondary,
    fontSize: 10,
  },
  wrapperDuration: {
    width: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
}));
