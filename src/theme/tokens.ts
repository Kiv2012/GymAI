export type ColorScheme = 'light' | 'dark';

export type ColorTokens = {
  background: string;
  surface: string;
  text: string;
  textMuted: string;
  primary: string;
  onPrimary: string;
  border: string;
  danger: string;
};

export const colors: Record<ColorScheme, ColorTokens> = {
  light: {
    background: '#FFFFFF',
    surface: '#F2F3F5',
    text: '#111318',
    textMuted: '#5B616E',
    primary: '#B8401C',
    onPrimary: '#FFFFFF',
    border: '#D9DCE1',
    danger: '#C62828',
  },
  dark: {
    background: '#0E0F12',
    surface: '#1B1D22',
    text: '#F3F4F6',
    textMuted: '#A3A9B5',
    primary: '#FF7A50',
    onPrimary: '#111318',
    border: '#2E3138',
    danger: '#EF5350',
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const typography = {
  title: { fontSize: 28, lineHeight: 34, fontWeight: '700' },
  subtitle: { fontSize: 20, lineHeight: 26, fontWeight: '600' },
  body: { fontSize: 16, lineHeight: 22, fontWeight: '400' },
  caption: { fontSize: 13, lineHeight: 18, fontWeight: '400' },
} as const;
