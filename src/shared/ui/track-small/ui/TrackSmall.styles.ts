import { createStyles } from '@shared/theme';

export const useStyles = createStyles(({ colors }) => ({
  wrapperInform: {
    flexDirection: 'row',
    gap: 10,
    flex: 1,
  },
  wrapperAvatar: {
    borderRadius: 4,
    height: '100%',
    aspectRatio: 1 / 1,
    overflow: 'hidden',
  },
  wrapperText: {
    justifyContent: 'flex-start',
    flex: 1,
    overflow: 'hidden',
    gap: 4,
  },
  text: {
    color: colors.text_base,
    fontSize: 12,
  },
  textArtist: {
    color: colors.text_secondary,
    fontSize: 12,
  },
  avatar: {
    height: '100%',
    aspectRatio: 1 / 1,
  },
}));
