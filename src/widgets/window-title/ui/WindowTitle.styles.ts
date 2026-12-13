import { createStyles } from '@shared/theme';

export const useStyles = createStyles(theme => ({
  container: {
    height: 40,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 90,
    flexDirection: 'row',
    experimental_backgroundImage: theme.colors.linear_gradient_1,
  },
  wrapperTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    height: '100%',
  },
  image: {
    width: 36,
    height: 36,
  },
  textTitle: {
    color: theme.colors.text_base,
    fontWeight: 'bold',
  },
}));
