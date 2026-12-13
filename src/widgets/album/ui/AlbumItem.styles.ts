import { createStyles } from '@shared/theme';

export const useStyles = createStyles(theme => ({
  glow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: theme.radii.border,

    boxShadow: theme.colors.shadow,
  },
  wrapper: {
    borderRadius: theme.radii.border,
    flexDirection: 'column',
    width: theme.size.width_album_card,
    height: theme.size.height_album_card,
    backgroundColor: theme.colors.bg_surface_2,
    flex: 1,
    marginVertical: 10,
  },
  wrapperAvatar: {
    width: '100%',
    aspectRatio: 1 / 1,
    overflow: 'hidden',
    borderTopLeftRadius: theme.radii.border,
    borderTopRightRadius: theme.radii.border,
  },
  wrapperTitle: {
    gap: 4,
    flex: 1,
    padding: 8,
  },
  avatar: {
    height: '100%',
    aspectRatio: 1 / 1,
  },
  single: {
    color: theme.colors.text_secondary,
    fontSize: 10,
  },
  title: {
    color: theme.colors.text_base,
    fontSize: 12,
    fontWeight: 'bold',
    width: '100%',
  },
  label: {
    color: theme.colors.text_secondary,
    fontSize: 10,
  },
}));
