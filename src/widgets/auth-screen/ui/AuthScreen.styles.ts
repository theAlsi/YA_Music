import { createStyles } from '@shared/theme';

export const useStyles = createStyles(({ colors, radii, indents, fonts }) => ({
  screen: {
    flex: 1,
    flexDirection: 'column',
    width: 700,
    height: 450,
    padding: 24,
    gap: indents.base,
  },
  title: {
    fontSize: 24,
    color: colors.text_base,
  },
  description: {
    fontSize: fonts.size,
    color: colors.text_secondary,
  },
  button: {
    experimental_backgroundImage: colors.linear_gradient,
    padding: indents.base,
    borderRadius: radii.border,
    cursor: 'pointer',
    flexDirection: 'row',
    gap: indents.base,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: fonts.size,
    color: colors.text_base,
  },
  code: {
    padding: indents.base,
    backgroundColor: colors.bg_surface_2,
    borderRadius: radii.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  codeTitle: {
    color: colors.text_secondary,
    fontSize: 14,
  },
  textCode: {
    color: colors.text_secondary,
    fontSize: fonts.size,
  },
  status: {
    padding: indents.base,
    backgroundColor: colors.bg_surface_2,
    borderRadius: radii.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: indents.base,
  },
  close: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  textClose: {
    fontSize: 24,
    color: colors.text_base,
  },
  pressClose: {
    backgroundColor: colors.bg_surface_2,
    cursor: 'pointer',
    padding: indents.base,
    borderRadius: radii.border,
  },
}));
