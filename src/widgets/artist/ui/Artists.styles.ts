import { createStyles } from '@shared/theme';

export const useArtistsStyles = createStyles(({ colors, radii, fonts }) => ({
  wrapper: {
    backgroundColor: colors.bg_surface,
    borderRadius: radii.border,
    height: '100%',
    aspectRatio: 9 / 16,
  },
  wrapperArtists: {
    flex: 1,
    flexDirection: 'column',
    width: '100%',
    overflow: 'hidden',
    borderRadius: radii.border,
  },
  wrapperVideo: {
    flex: 1,
    width: '100%',
    height: '100%',
    borderRadius: radii.border,
    overflow: 'hidden',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  title: {
    color: colors.text_secondary,
    fontWeight: 'bold',
    fontSize: fonts.size,
  },
}));

export const useArtistItemStyles = createStyles(
  ({ colors, radii, indents }) => ({
    wrapper: {
      flex: 1,
      width: '100%',
      height: '100%',
    },
    avatar: {
      width: '100%',
      height: '100%',
    },
    wrapperName: {
      position: 'absolute',
      backgroundColor: colors.bg_surface,
      top: 8,
      left: 8,
      paddingVertical: indents.base / 2,
      paddingHorizontal: indents.base,
      borderRadius: radii.border,
      experimental_backgroundImage: colors.linear_gradient,
    },
    name: {
      color: colors.text_base,
      fontSize: 12,
      fontWeight: 'bold',
    },
  }),
);
