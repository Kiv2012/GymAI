import { colors, type ColorScheme } from '../tokens';

/** Độ sáng tương đối theo WCAG 2.x. */
function luminance(hex: string): number {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

const SCHEMES: ColorScheme[] = ['light', 'dark'];

describe.each(SCHEMES)('độ tương phản bộ màu %s (WCAG AA ≥ 4.5:1)', (scheme) => {
  const c = colors[scheme];

  it.each([
    ['text / background', c.text, c.background],
    ['textMuted / background', c.textMuted, c.background],
    ['text / surface', c.text, c.surface],
    ['onPrimary / primary', c.onPrimary, c.primary],
    ['primary / background (tab đang chọn)', c.primary, c.background],
    ['danger / background', c.danger, c.background],
  ])('%s', (_name, fg, bg) => {
    expect(contrast(fg, bg)).toBeGreaterThanOrEqual(4.5);
  });
});
