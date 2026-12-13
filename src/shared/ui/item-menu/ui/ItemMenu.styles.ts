import { createStyles } from '@shared/theme';

export const useStyles = createStyles(({ colors, indents, radii }) => ({
  item: {
    flexDirection: 'row',
    gap: indents.base / 2,
    opacity: 0.8,
    cursor: 'pointer',
    padding: indents.base / 2,
    borderRadius: radii.border / 2,
    paddingRight: 24,
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    gap: indents.base / 2,
    alignItems: 'center',
  },
  hovered: {
    opacity: 1,
    backgroundColor: colors.color_accent,
  },
  text: {
    color: colors.text_secondary,
    fontSize: 14,
  },
}));
