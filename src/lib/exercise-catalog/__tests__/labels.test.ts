import {
  EQUIPMENT_LABELS,
  KIND_LABELS,
  LEVEL_LABELS,
  MECHANIC_LABELS,
  MUSCLE_GROUP_LABELS,
  MUSCLE_LABELS,
  SUB_GROUP_LABELS,
} from '../labels';
import { EQUIPMENT, KINDS, LEVELS, MECHANICS, MUSCLE_GROUPS, MUSCLES, SUB_GROUPS } from '../schema';

describe('bảng nhãn', () => {
  it.each([
    ['kind', KINDS, KIND_LABELS],
    ['nhóm cơ', MUSCLE_GROUPS, MUSCLE_GROUP_LABELS],
    ['nhóm cơ con', SUB_GROUPS, SUB_GROUP_LABELS],
    ['cơ', MUSCLES, MUSCLE_LABELS],
    ['dụng cụ', EQUIPMENT, EQUIPMENT_LABELS],
    ['độ khó', LEVELS, LEVEL_LABELS],
    ['cơ chế', MECHANICS, MECHANIC_LABELS],
  ] as const)('mọi mã %s đều có nhãn en và vi không rỗng', (_name, codes, labels) => {
    const table = labels as Record<string, { en: string; vi: string }>;
    for (const code of codes) {
      expect(table[code]?.en.trim()).toBeTruthy();
      expect(table[code]?.vi.trim()).toBeTruthy();
    }
    expect(Object.keys(table).sort()).toEqual([...codes].sort());
  });

  it('dùng đúng bản dịch của FitTrack', () => {
    expect(MUSCLE_GROUP_LABELS.Chest.vi).toBe('Ngực');
    expect(MUSCLE_GROUP_LABELS['Full Body'].vi).toBe('Toàn thân');
    expect(SUB_GROUP_LABELS['Upper back'].vi).toBe('Lưng giữa & cầu vai');
    expect(MUSCLE_LABELS.chest.vi).toBe('Ngực');
    expect(MUSCLE_LABELS.adductors.vi).toBe('Đùi trong');
    expect(EQUIPMENT_LABELS.Bodyweight.vi).toBe('Trọng lượng cơ thể');
    expect(KIND_LABELS.mobility.vi).toBe('Giãn cơ');
    expect(LEVEL_LABELS.Beginner.vi).toBe('Người mới');
    expect(MECHANIC_LABELS.Compound.vi).toBe('Đa khớp');
  });
});
