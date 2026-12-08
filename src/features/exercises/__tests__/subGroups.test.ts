import { getExercises } from '@/lib/exercise-catalog';

import { SUB_GROUPS_BY_GROUP, subGroupsFor } from '../logic/subGroups';

describe('SUB_GROUPS_BY_GROUP', () => {
  it('là bảng nhóm cơ con cố định theo giải phẫu (YC-13)', () => {
    expect(SUB_GROUPS_BY_GROUP).toEqual({
      Chest: ['Upper chest'],
      Back: ['Lats', 'Upper back', 'Lower back'],
      Shoulders: ['Front delts', 'Side delts', 'Rear delts'],
      Abs: ['Obliques'],
      Core: ['Obliques', 'Lower back'],
      Quadriceps: ['Adductors'],
      Glutes: ['Abductors'],
    });
  });

  it('trên dữ liệu thật, mỗi nhóm con trong bảng có ít nhất một bài của nhóm đó', () => {
    const all = getExercises();
    for (const [group, subs] of Object.entries(SUB_GROUPS_BY_GROUP)) {
      for (const sub of subs) {
        const count = all.filter(
          (e) => e.groups.includes(group as never) && e.subGroups.includes(sub),
        ).length;
        expect({ group, sub, ok: count > 0 }).toEqual({ group, sub, ok: true });
      }
    }
  });
});

describe('subGroupsFor', () => {
  const all = getExercises();

  it('Ngực có "Ngực trên"', () => {
    expect(subGroupsFor('Chest', all)).toEqual(['Upper chest']);
  });

  it('nhóm không có trong bảng (Tay trước) thì rỗng, kể cả khi dữ liệu có cặp lạ', () => {
    expect(subGroupsFor('Biceps', all)).toEqual([]);
    expect(subGroupsFor('Triceps', all)).toEqual([]);
  });

  it('bỏ nhóm con không còn bài nào trong danh sách được truyền vào', () => {
    const onlyRear = all.filter((e) => e.subGroups.includes('Rear delts'));
    expect(subGroupsFor('Shoulders', onlyRear)).toEqual(['Rear delts']);
  });
});
