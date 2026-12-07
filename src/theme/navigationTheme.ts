import { DarkTheme, DefaultTheme, type Theme } from 'expo-router';

import { colors, type ColorScheme } from './tokens';

/** Theme của React Navigation dựng từ token, để nền navigator khớp nền Screen. */
export function navigationTheme(scheme: ColorScheme): Theme {
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
  const c = colors[scheme];

  return {
    ...base,
    colors: {
      ...base.colors,
      background: c.background,
      card: c.background,
      text: c.text,
      border: c.border,
      primary: c.primary,
      notification: c.danger,
    },
  };
}
