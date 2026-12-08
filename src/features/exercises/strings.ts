// Chuỗi giao diện của thư viện bài tập. Gom một chỗ để sau này chuyển sang i18n.
export const strings = {
  title: 'Bài tập',
  count: (n: number) => `${n} bài`,
  searchLabel: 'Tìm bài tập',
  searchPlaceholder: 'Tên bài, nhóm cơ, dụng cụ',
  allKinds: 'Tất cả',
  allSubGroups: 'Toàn bộ',
  compound: 'Compound',
  clearFilters: 'Xoá lọc',
  empty: 'Không có bài phù hợp',
  kindRow: 'Loại bài',
  groupRow: 'Nhóm cơ',
  subGroupRow: 'Nhóm cơ con',
} as const;
