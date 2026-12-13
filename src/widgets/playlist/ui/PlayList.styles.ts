import { createStyles } from '@shared/theme';

export const useStyles = createStyles(({ colors, radii, indents }) => ({
  playlist: {
    backgroundColor: colors.bg_surface,
    borderRadius: radii.border,
    paddingVertical: indents.base / 2,
    paddingHorizontal: 12,
    height: 130,
    flexDirection: 'row',
  },
}));

export const useItemStyles = createStyles(({ colors, radii, indents }) => ({
  wrapperItem: {
    backgroundColor: colors.button,
    flexDirection: 'row',
    borderRadius: radii.border,
    marginHorizontal: 4,
    alignItems: 'center',
    padding: 8,
    gap: 16,
    cursor: 'pointer',
    borderWidth: 3,
  },
  wrapperImage: {
    height: '100%',
    aspectRatio: 1 / 1,
    borderRadius: radii.border,
    overflow: 'hidden',
  },
  wrapperText: {
    gap: 8,
  },
  image: {
    height: '100%',
    aspectRatio: 1 / 1,
  },
  textTitle: {
    color: colors.text_base,
  },
  textCount: {
    color: colors.text_secondary,
    fontSize: 10,
  },
  wrapperNew: {
    borderWidth: 2,
    borderRadius: radii.border,
    borderStyle: 'dashed',
    borderColor: colors.button,
    marginHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: indents.base * 2,
    cursor: 'pointer',
    height: '100%',
  },
  textNew: {
    color: colors.text_secondary,
  },
  textPlus: {
    fontSize: 32,
    color: colors.text_secondary,
  },
  contextMenu: {
    position: 'absolute',
    top: 0,
    right: 8,
  },
  inputTitle: {
    backgroundColor: colors.bg_surface_2,
    fontSize: 12,
    padding: 4,
    width: 120,
    alignItems: 'center',
    borderRadius: 4,
  },
}));

export const useMenuStyles = createStyles(({ indents }) => ({
  content: {
    padding: indents.base / 2,
    flexDirection: 'column',
    gap: indents.base / 2,
  },
}));
