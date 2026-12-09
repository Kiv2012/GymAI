/**
 * Chuẩn hoá chữ để so khớp tìm kiếm: bỏ dấu tiếng Việt, đổi đ → d, chữ thường, gộp khoảng trắng.
 * "Đạp xe" và "dap xe" cho cùng kết quả.
 */
export function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}
