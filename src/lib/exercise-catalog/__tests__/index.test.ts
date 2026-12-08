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

  it('nạp module (cả labels) mà không kéo zod vào bundle app', () => {
    // Theo hành vi, không dò chữ: bất kỳ đường import giá trị nào tới schema hay zod đều làm test đỏ.
    jest.isolateModules(() => {
      jest.doMock('zod', () => {
        throw new Error('zod bị nạp lúc chạy');
      });
      expect(() => {
        // Phải require bên trong isolateModules để nạp lại module sau khi đã mock zod.
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        const mod = require('..') as typeof import('..');
        mod.getExercises();
      }).not.toThrow();
    });
  });

  it('không gọi mạng: nạp module và gọi cả hai API mà fetch không được gọi', () => {
    const fetchSpy = jest.fn(() => Promise.reject(new Error('không được gọi mạng')));
    const original = globalThis.fetch;
    globalThis.fetch = fetchSpy as unknown as typeof fetch;
    try {
      jest.isolateModules(() => {
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        const mod = require('..') as typeof import('..');
        mod.getExercises();
        mod.getExerciseById('Barbell_Bench_Press_-_Medium_Grip');
        mod.getExerciseById('khong-ton-tai');
      });
      expect(fetchSpy).not.toHaveBeenCalled();
    } finally {
      globalThis.fetch = original;
    }
  });

  it('không import Supabase', () => {
    expect(source).not.toMatch(/supabase/i);
  });
});
