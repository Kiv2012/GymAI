import { useColorScheme } from 'react-native';

import { colors, spacing, typography, type ColorScheme } from './tokens';

export function useTheme() {
  const scheme: ColorScheme = useColorScheme() === 'dark' ? 'dark' : 'light';

  return { scheme, colors: colors[scheme], spacing, typography };
}

export type Theme = ReturnType<typeof useTheme>;
