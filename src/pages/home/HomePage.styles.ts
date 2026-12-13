import { createStyles } from '@shared/theme';

export const useStyles = createStyles(theme => ({
  window: {
    flex: 1,
    flexDirection: 'column',
  },
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.bg_base,
    padding: theme.indents.base,
    gap: theme.indents.base,
  },
  wrapperCenter: {
    flex: 1,
    flexDirection: 'row',
    gap: theme.indents.base,
  },
  wrapperAdditional: {
    flex: 1,
    gap: theme.indents.base,
  },
  wrapperLeft: {
    gap: theme.indents.base,
    flex: 1,
  },
  error: {
    color: 'red',
    fontSize: theme.fonts.size,
    textAlign: 'center',
    padding: theme.indents.base,
  },
}));
