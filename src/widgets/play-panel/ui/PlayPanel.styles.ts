import { createStyles } from '@shared/theme';

export const useStyles = createStyles(({ colors, radii, indents }) => ({
  player: {
    height: 100,
    backgroundColor: colors.bg_surface,
    borderRadius: radii.border,
  },
  panel: {
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: indents.base,
    alignItems: 'center',
  },
  panelRight: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    right: 0,
    marginRight: indents.base,
  },
  panelLeft: {
    marginLeft: indents.base,
    paddingVertical: indents.base / 2,
    position: 'absolute',
    left: 0,
    height: '100%',
    width: '30%',
    overflow: 'hidden',
  },
}));

export const useControlStyles = createStyles(() => ({
  panelCenter: {
    flex: 1,
    flexDirection: 'row',
    gap: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
}));
