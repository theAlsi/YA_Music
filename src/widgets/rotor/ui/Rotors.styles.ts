import { createStyles } from '@shared/theme';

export const useStyles = createStyles(({ colors, radii, indents }) => ({
  wrapper: {
    backgroundColor: colors.bg_surface,
    borderRadius: radii.border,
    paddingVertical: indents.base / 2,
    paddingHorizontal: 12,
  },
}));

export const useStationStyles = createStyles(
  ({ colors, radii, size, indents }) => ({
    container: {
      height: 40,
      paddingHorizontal: 4,
    },
    wrapperItem: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.button,
      borderRadius: radii.border,
      paddingHorizontal: indents.base / 2,
      gap: indents.base / 2,
      cursor: 'pointer',
      width: size.width_rotor_station,
      height: '100%',
      overflow: 'hidden',
    },
    image: {
      height: 20,
      aspectRatio: 1 / 1,
    },
    name: {
      color: colors.text_base,
      fontSize: 12,
    },
  }),
);
