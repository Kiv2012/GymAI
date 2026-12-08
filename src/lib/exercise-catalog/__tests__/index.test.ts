import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { getExerciseById, getExercises } from '..';

describe('getExercises', () => {
  it('trả về toàn bộ 889 bài của danh mục', () => {
    expect(getExercises()).toHaveLength(889);
  });

  it('gọi nhiều lần trả về cùng một danh sách', () => {
    expect(getExercises()).toBe(getExercises());
  });
});

describe('getExerciseById', () => {
  it('id có thì trả bài, dùng tên viết tay', () => {
    const bench = getExerciseById('Barbell_Bench_Press_-_Medium_Grip');
    expect(bench?.name).toBe('Barbell Bench Press');
    expect(bench?.steps[0]?.title?.en).toBe('Set up');
  });

  it('tìm được bài cardio bổ sung theo id dạng cardio:', () => {
    expect(getExerciseById('cardio:cyc')?.kind).toBe('cardio');
  });

  it('id không có thì trả undefined, không ném lỗi', () => {
    expect(getExerciseById('khong-ton-tai')).toBeUndefined();
  });
});

describe('module danh mục', () => {
  const source = readFileSync(join(__dirname, '..', 'index.ts'), 'utf8');

  it('chỉ import kiểu từ schema, không kéo zod vào bundle app', () => {
    expect(source).not.toMatch(/from 'zod'/);
    expect(source).not.toMatch(/^import (?!type )[^;]*from '\.\/schema'/m);
  });

  it('không gọi mạng hay Supabase', () => {
    expect(source).not.toMatch(/fetch\(|supabase/i);
  });
});
