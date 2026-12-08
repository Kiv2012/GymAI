// Chuỗi giao diện của thư viện bài tập. Gom một chỗ để sau này chuyển sang i18n.
export const strings = {
  title: 'Bài tập',
  count: (n: number) => `${n} bài`,
} as const;
