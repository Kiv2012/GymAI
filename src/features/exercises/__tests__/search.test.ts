import { getExercises } from '@/lib/exercise-catalog';

import * as normalize from '../logic/normalize';
import { EMPTY_FILTERS, filterExercises } from '../logic/filter';
import { buildSearchIndex } from '../logic/search';

const all = getExercises();
const index = buildSearchIndex(all);

function search(query: string) {
  return filterExercises(all, index, { ...EMPTY_FILTERS, query });
}

describe('tìm kiếm không dấu (YC-12)', () => {
  it('"nguc" chỉ còn bài nhóm Ngực, có cả bài tên tiếng Anh', () => {
    const result = search('nguc');
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((e) => e.groups.includes('Chest'))).toBe(true);
    expect(result.map((e) => e.name)).toContain('Barbell Bench Press');
  });

  it('"chay bo" ra hoạt động cardio "Chạy bộ"', () => {
    expect(search('chay bo').map((e) => e.nameVi)).toContain('Chạy bộ');
  });

  it('nhiều từ: mọi bài còn lại chứa đủ các từ', () => {
    const result = search('Bench  DUMBBELL');
    expect(result.length).toBeGreaterThan(0);
    for (const e of result) {
      const text = index.get(e.id) ?? '';
      expect({ id: e.id, ok: text.includes('bench') && text.includes('dumbbell') }).toEqual({
        id: e.id,
        ok: true,
      });
    }
  });

  it('chuỗi rỗng hoặc chỉ có khoảng trắng thì không lọc', () => {
    expect(search('')).toHaveLength(all.length);
    expect(search('   ')).toHaveLength(all.length);
  });

  it('không khớp gì thì trả mảng rỗng', () => {
    expect(search('zzzz khong co')).toEqual([]);
  });
});

describe('chỉ mục tính một lần (YC-17)', () => {
  it('lọc nhiều lần chỉ chuẩn hoá chữ tìm, không chuẩn hoá lại dữ liệu', () => {
    const spy = jest.spyOn(normalize, 'normalizeText');
    try {
      search('nguc');
      search('bench');
      search('chay bo');
      expect(spy).toHaveBeenCalledTimes(3);
    } finally {
      spy.mockRestore();
    }
  });
});
