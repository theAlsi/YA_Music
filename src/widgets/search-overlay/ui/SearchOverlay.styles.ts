import { createStyles } from '@shared/theme';

export const useStyles = createStyles(({ colors, radii, indents }) => ({
  overlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 1000,
    alignItems: 'center',
  },

  backdrop: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.18)',
  },

  popover: {
    position: 'absolute',
    top: 70,
    width: '80%',
    height: '70%',
    backgroundColor: colors.bg_surface,
    borderRadius: radii.border,
    boxShadow:
      '0px 20px 60px rgba(0, 0, 0, 0.50), 0px 0px 30px rgba(79, 140, 255, 0.06)',
  },

  content: {
    flex: 1,
    flexDirection: 'row',
    padding: indents.base,
    paddingTop: 0,
  },

  columnRight: {
    flex: 1,
    borderLeftWidth: 1,
    borderLeftColor: colors.button,
    paddingHorizontal: indents.base,
  },
}));

export const useAlbumStyles = createStyles(({ colors, indents }) => ({
  wrapper: {
    flex: 1,
  },
  wrapperTitle: {
    flexDirection: 'row',
    gap: indents.base / 2,
    alignItems: 'center',
    paddingBottom: indents.base,
  },
  textTitle: {
    color: colors.text_base,
    fontSize: 20,
  },
}));

export const useHeaderStyles = createStyles(({ colors, indents }) => ({
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: indents.base,
  },
  press: {
    cursor: 'pointer',
  },
  text: {
    color: colors.text_secondary,
    fontSize: 20,
  },
  wrapperButton: {
    flexDirection: 'row',
    gap: indents.base / 2,
  },
}));

export const useItemStyles = createStyles(
  ({ colors, radii, size, indents }) => ({
    wrapper: {
      height: size.height_track_item,
      flexDirection: 'row',
      borderRadius: radii.border,
      overflow: 'hidden',
      paddingVertical: indents.base / 2,
      paddingLeft: 20,
      paddingRight: indents.base,
      gap: indents.base / 2,
      cursor: 'pointer',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    wrapperImage: {
      height: '100%',
      aspectRatio: 1,
      borderRadius: 4,
      overflow: 'hidden',
    },
    image: {
      height: '100%',
      aspectRatio: 1 / 1,
    },
    textTitle: {
      color: colors.text_base,
      fontSize: 14,
    },
    text: {
      fontSize: 10,
      color: colors.text_secondary,
    },
    wrapperHeader: {
      flexDirection: 'row',
      gap: indents.base / 2,
    },
  }),
);

export const usePlaylistStyles = createStyles(({ colors, indents }) => ({
  wrapper: {
    flex: 1,
    marginTop: indents.base * 2,
  },
  wrapperTitle: {
    flexDirection: 'row',
    gap: indents.base / 2,
    alignItems: 'center',
    paddingBottom: indents.base,
  },
  textTitle: {
    color: colors.text_base,
    fontSize: 20,
  },
}));

export const useTrackStyles = createStyles(({ colors, indents }) => ({
  wrapper: {
    flex: 1,
    paddingRight: indents.base,
  },
  wrapperTitle: {
    flexDirection: 'row',
    gap: indents.base / 2,
    alignItems: 'center',
    paddingBottom: indents.base,
  },
  textTitle: {
    color: colors.text_base,
    fontSize: 20,
  },
}));
