import { getExerciseById, getExercises, type Exercise } from '@/lib/exercise-catalog';

import { findSimilar } from '../logic/similar';

const base = getExerciseById('Barbell_Bench_Press_-_Medium_Grip')!;

function make(id: string, overrides: Partial<Exercise> = {}): Exercise {
  return { ...base, id, name: id, nameVi: undefined, ...overrides };
}

const current = make('Current', {
  groups: ['Chest', 'Triceps'],
  equipment: 'Barbell',
  mechanic: 'Compound',
  level: 'Beginner',
});

describe('findSimilar (YC-15)', () => {
  it('chỉ lấy bài cùng loại có nhóm cơ chính của bài đang xem, bỏ chính nó', () => {
    const pool = [
      current,
      make('Ok', { groups: ['Triceps', 'Chest'] }),
      make('Wrong kind', { kind: 'mobility', groups: ['Chest'] }),
      make('Wrong group', { groups: ['Triceps'] }),
    ];
    expect(findSimilar(current, pool).map((e) => e.id)).toEqual(['Ok']);
  });

  it('xếp theo điểm, hoà điểm thì theo tên', () => {
    const shared = { equipment: 'Cable', mechanic: 'Isolation', level: 'Advanced' } as const;
    const pool = [
      current,
      // groups[0] khác (+0), cùng dụng cụ, cơ chế, độ khó: 3 điểm
      make('Same rest', {
        groups: ['Triceps', 'Chest'],
        equipment: 'Barbell',
        mechanic: 'Compound',
        level: 'Beginner',
      }),
      // cùng groups[0] (+2), không cùng gì khác: 2 điểm
      make('B same group', { groups: ['Chest'], ...shared }),
      make('A same group', { groups: ['Chest'], ...shared }),
      // cùng groups[0] + dụng cụ: 3 điểm
      make('Group and equipment', { groups: ['Chest'], ...shared, equipment: 'Barbell' }),
      // khớp hết: 5 điểm
      make('All', {
        groups: ['Chest'],
        equipment: 'Barbell',
        mechanic: 'Compound',
        level: 'Beginner',
      }),
    ];
    expect(findSimilar(current, pool).map((e) => e.id)).toEqual([
      'All',
      'Group and equipment',
      'Same rest',
      'A same group',
      'B same group',
    ]);
  });

  it('tối đa 6 bài', () => {
    const pool = [current, ...Array.from({ length: 10 }, (_, i) => make(`E${i}`))];
    expect(findSimilar(current, pool)).toHaveLength(6);
  });

  it('không có bài nào thoả thì trả mảng rỗng', () => {
    expect(findSimilar(current, [current, make('Other', { kind: 'cardio' })])).toEqual([]);
  });

  it('trên dữ liệu thật, bench press có 1–6 bài strength có Ngực', () => {
    const result = findSimilar(base, getExercises());
    expect(result.length).toBeGreaterThanOrEqual(1);
    expect(result.length).toBeLessThanOrEqual(6);
    for (const e of result) {
      expect(e.id).not.toBe(base.id);
      expect(e.kind).toBe('strength');
      expect(e.groups).toContain('Chest');
    }
  });
});
