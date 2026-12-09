import { normalizeText } from '../logic/normalize';

describe('normalizeText', () => {
  it.each([
    ['Ngực', 'nguc'],
    ['Đạp xe', 'dap xe'],
    ['ĐÙI TRƯỚC', 'dui truoc'],
    ['  Barbell   Bench  Press ', 'barbell bench press'],
    ['Lưng giữa & cầu vai', 'lung giua & cau vai'],
    ['', ''],
  ])('"%s" → "%s"', (input, expected) => {
    expect(normalizeText(input)).toBe(expected);
  });
});
