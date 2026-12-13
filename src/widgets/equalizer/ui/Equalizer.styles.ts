import { createStyles } from '@shared/theme';

export const useEqualizerStyles = createStyles(
  ({ colors, radii, fonts, indents }) => ({
    collapse: {
      backgroundColor: colors.bg_surface,
      height: 24,
      borderRadius: radii.border,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: indents.base,
    },
    collapseText: {
      color: colors.text_secondary,
      fontWeight: 'bold',
      fontSize: fonts.size,
    },
  }),
);

export const usePresetStyles = createStyles(
  ({ size, colors, radii, indents }) => ({
    wrapper: {
      height: size.height_preset,
      paddingVertical: indents.base / 4,
      paddingHorizontal: indents.base / 2,
    },
    wrapperPresetItem: {
      flex: 1,
    },
    preset: {
      backgroundColor: colors.button,
      padding: indents.base / 2,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: radii.border,
      cursor: 'pointer',
    },
    text: {
      color: '#e6eaf2',
    },
  }),
);

export const useRenderStyles = createStyles(({ colors, radii, indents }) => ({
  wrapper: {
    backgroundColor: colors.bg_surface,
    borderRadius: radii.border,
    flexDirection: 'row',
    height: 250,
    overflow: 'hidden',
  },
  wrapperPresets: {
    paddingHorizontal: indents.base / 2,
    paddingVertical: indents.base / 2,
    width: 300,
  },
  wrapperEqualizer: {
    paddingVertical: indents.base / 2,
    overflow: 'hidden',
    paddingRight: indents.base,
    flex: 1,
  },
  equalizer: {
    flex: 1,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  wrapperLevel: {
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'space-between',
    paddingTop: 4,
    paddingBottom: 24,
  },
  wrapperBand: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  textLevel: {
    color: colors.text_secondary,
  },
}));
