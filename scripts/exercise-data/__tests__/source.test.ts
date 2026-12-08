/**
 * @jest-environment node
 */
import { createHash } from 'node:crypto';

import { fetchRawExercises, parseRawExercises, SOURCE } from '../source.ts';

const rawExercise = {
  id: '3_4_Sit-Up',
  name: '3/4 Sit-Up',
  force: 'pull',
  level: 'beginner',
  mechanic: 'compound',
  equipment: 'body only',
  primaryMuscles: ['abdominals'],
  secondaryMuscles: [],
  instructions: ['Lie down on the floor.'],
  category: 'strength',
  images: ['3_4_Sit-Up/0.jpg'],
};

const body = JSON.stringify([rawExercise]);
const sha256 = (text: string) => createHash('sha256').update(text).digest('hex');

function fakeFetch(text: string, status = 200) {
  return jest.fn(() =>
    Promise.resolve({ ok: status === 200, status, text: () => Promise.resolve(text) }),
  );
}

describe('SOURCE', () => {
  it('ghim đúng commit và URL của free-exercise-db', () => {
    expect(SOURCE.commit).toBe('f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5');
    expect(SOURCE.rawUrl).toBe(
      'https://raw.githubusercontent.com/yuhonas/free-exercise-db/f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5/dist/exercises.json',
    );
    expect(SOURCE.sha256).toBe('5bb747e3fc658f095a60dcbf6d53c96627acdcc6ffb6fffde86f7e26995d40bf');
  });
});

describe('fetchRawExercises', () => {
  it('trả về dữ liệu thô khi SHA-256 khớp', async () => {
    const fetch = fakeFetch(body);
    const result = await fetchRawExercises({ fetch, expectedSha256: sha256(body) });
    expect(fetch).toHaveBeenCalledWith(SOURCE.rawUrl);
    expect(result).toEqual([rawExercise]);
  });

  it('ném lỗi khi SHA-256 không khớp', async () => {
    await expect(
      fetchRawExercises({ fetch: fakeFetch(body), expectedSha256: sha256('khác') }),
    ).rejects.toThrow('SHA-256 không khớp');
  });

  it('ném lỗi khi HTTP không thành công', async () => {
    await expect(
      fetchRawExercises({ fetch: fakeFetch('', 404), expectedSha256: sha256('') }),
    ).rejects.toThrow('HTTP 404');
  });
});

describe('parseRawExercises', () => {
  it('báo id khi một bài thô sai cấu trúc', () => {
    const bad = [{ ...rawExercise, id: 'Bai_Hong', instructions: 'không phải mảng' }];
    expect(() => parseRawExercises(bad)).toThrow(/Bai_Hong.*instructions/);
  });

  it('báo lỗi khi dữ liệu không phải mảng', () => {
    expect(() => parseRawExercises({ exercises: [] })).toThrow('mảng');
  });
});
