import { navigationTheme } from '../navigationTheme';
import { colors } from '../tokens';

describe('navigationTheme', () => {
  it.each(['light', 'dark'] as const)('màu navigator lấy từ token bộ %s', (scheme) => {
    const theme = navigationTheme(scheme);

    expect(theme.dark).toBe(scheme === 'dark');
    expect(theme.colors).toMatchObject({
      background: colors[scheme].background,
      card: colors[scheme].background,
      text: colors[scheme].text,
      border: colors[scheme].border,
      primary: colors[scheme].primary,
    });
  });
});
