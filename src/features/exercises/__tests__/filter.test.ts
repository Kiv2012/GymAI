import { getExercises } from '@/lib/exercise-catalog';

import {
  EMPTY_FILTERS,
  filterExercises,
  hasActiveFilters,
  type ExerciseFilters,
} from '../logic/filter';
import { buildSearchIndex } from '../logic/search';

const all = getExercises();
const index = buildSearchIndex(all);
const run = (filters: Partial<ExerciseFilters>) =>
  filterExercises(all, index, { ...EMPTY_FILTERS, ...filters });

describe('filterExercises (YC-13)', () => {
  it('không có bộ lọc thì giữ nguyên danh sách và thứ tự', () => {
    expect(run({})).toEqual(all);
  });

  it('lọc theo loại bài', () => {
    const result = run({ kind: 'mobility' });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((e) => e.kind === 'mobility')).toBe(true);
  });

  it('kết hợp loại, nhóm, nhóm con, dụng cụ theo AND (kịch bản Vai sau + Tạ đơn)', () => {
    const result = run({
      kind: 'strength',
      group: 'Shoulders',
      subGroup: 'Rear delts',
      equipment: ['Dumbbells'],
    });
    const expected = all.filter(
      (e) =>
        e.kind === 'strength' &&
        e.groups.includes('Shoulders') &&
        e.subGroups.includes('Rear delts') &&
        e.equipment === 'Dumbbells',
    );
    expect(result.length).toBeGreaterThan(0);
    expect(result).toEqual(expected);
  });

  it('nhiều dụng cụ thì kết hợp theo OR', () => {
    const result = run({ equipment: ['Barbell', 'Kettlebell'] });
    const barbell = run({ equipment: ['Barbell'] }).length;
    const kettlebell = run({ equipment: ['Kettlebell'] }).length;
    expect(result).toHaveLength(barbell + kettlebell);
    expect(result.every((e) => e.equipment === 'Barbell' || e.equipment === 'Kettlebell')).toBe(
      true,
    );
  });

  it('nhiều độ khó thì kết hợp theo OR', () => {
    const result = run({ levels: ['Beginner', 'Advanced'] });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((e) => e.level === 'Beginner' || e.level === 'Advanced')).toBe(true);
    expect(result.some((e) => e.level === 'Advanced')).toBe(true);
  });

  it('Compound chỉ giữ bài có mechanic Compound', () => {
    const result = run({ compoundOnly: true });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((e) => e.mechanic === 'Compound')).toBe(true);
  });

  it('chữ tìm và bộ lọc kết hợp theo AND', () => {
    const result = run({ query: 'press', group: 'Chest', levels: ['Beginner'] });
    expect(result.length).toBeGreaterThan(0);
    for (const e of result) {
      expect(e.groups).toContain('Chest');
      expect(e.level).toBe('Beginner');
      expect(index.get(e.id)).toContain('press');
    }
  });
});

describe('hasActiveFilters', () => {
  it('mặc định là không có bộ lọc', () => {
    expect(hasActiveFilters(EMPTY_FILTERS)).toBe(false);
  });

  it.each<Partial<ExerciseFilters>>([
    { query: 'bench' },
    { kind: 'cardio' },
    { group: 'Chest' },
    { subGroup: 'Upper chest' },
    { equipment: ['Cable'] },
    { levels: ['Beginner'] },
    { compoundOnly: true },
  ])('%o là có bộ lọc', (filters) => {
    expect(hasActiveFilters({ ...EMPTY_FILTERS, ...filters })).toBe(true);
  });

  it('chữ tìm chỉ có khoảng trắng không tính là bộ lọc', () => {
    expect(hasActiveFilters({ ...EMPTY_FILTERS, query: '  ' })).toBe(false);
  });
});
