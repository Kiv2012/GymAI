import { getExerciseById, getExercises } from '@/lib/exercise-catalog';

import { displayName, equipmentText } from '../logic/display';

function byId(id: string) {
  const exercise = getExerciseById(id);
  if (!exercise) throw new Error(`thiếu bài ${id}`);
  return exercise;
}

describe('displayName', () => {
  it('dùng tên tiếng Việt khi có (hoạt động cardio)', () => {
    const running = getExercises().find((e) => e.nameVi === 'Chạy bộ');
    expect(running && displayName(running)).toBe('Chạy bộ');
  });

  it('không có tên tiếng Việt thì dùng tên gốc', () => {
    expect(displayName(byId('Barbell_Bench_Press_-_Medium_Grip'))).toBe('Barbell Bench Press');
  });
});

describe('equipmentText', () => {
  it('bài viết tay có nhãn dụng cụ riêng thì dùng bản tiếng Việt của nhãn đó', () => {
    expect(equipmentText(byId('Barbell_Bench_Press_-_Medium_Grip'))).toBe('Thanh đòn, ghế');
  });

  it('bài khác dùng nhãn tiếng Việt của mã dụng cụ', () => {
    const plain = getExercises().find((e) => !e.equipmentLabel && e.equipment === 'Dumbbells');
    expect(plain && equipmentText(plain)).toBe('Tạ đơn');
  });
});
