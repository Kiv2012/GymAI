/**
 * @jest-environment node
 */
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { buildCatalog } from '../catalog.ts';
import type { RawExercise } from '../source.ts';
import { mergeTranslations, missingSteps, missingTranslations, readBatches } from '../translate.ts';

function raw(id: string, instructions: string[]): RawExercise {
  return {
    id,
    name: id.replaceAll('_', ' '),
    force: 'pull',
    level: 'beginner',
    mechanic: 'isolation',
    equipment: 'dumbbell',
    primaryMuscles: ['biceps'],
    secondaryMuscles: [],
    instructions,
    category: 'strength',
    images: [],
  };
}

const zottman = raw('Zottman_Curl', ['Stand up.', '', 'Curl the weights.']);
const concentration = raw('Concentration_Curls', ['Hold the dumbbells.']);
const source = [zottman, concentration];

const zottmanBatch = {
  Zottman_Curl: { en: ['Stand up.', 'Curl the weights.'], vi: ['Đứng thẳng.', 'Cuốn tạ lên.'] },
};

describe('mergeTranslations', () => {
  it('ghép bản dịch của nhiều lô theo id, đếm bước sau khi bỏ bước rỗng', () => {
    const stepsVi = mergeTranslations(
      [
        { file: 'lo-01.json', data: zottmanBatch },
        {
          file: 'lo-02.json',
          data: { Concentration_Curls: { en: ['Hold the dumbbells.'], vi: ['Cầm hai quả tạ.'] } },
        },
      ],
      source,
    );
    expect(stepsVi.get('Zottman_Curl')).toEqual(['Đứng thẳng.', 'Cuốn tạ lên.']);
    expect(stepsVi.get('Concentration_Curls')).toEqual(['Cầm hai quả tạ.']);
  });

  it('lệch số bước thì báo file, id và số bước', () => {
    const data = {
      Zottman_Curl: { en: ['Stand up.', 'Curl the weights.'], vi: ['Đứng thẳng.'] },
    };
    expect(() => mergeTranslations([{ file: 'lo-01.json', data }], source)).toThrow(
      'lo-01.json, Zottman_Curl: bản dịch có 1 bước, bản gốc có 2 bước',
    );
  });

  it('bản en trong lô lệch số bước so với nguồn thì báo số bước en, không phải vi', () => {
    const data = {
      Zottman_Curl: { en: ['Stand up.'], vi: ['Đứng thẳng.', 'Cuốn tạ lên.'] },
    };
    expect(() => mergeTranslations([{ file: 'lo-01.json', data }], source)).toThrow(
      'lo-01.json, Zottman_Curl: bản en trong lô có 1 bước, nguồn có 2 bước (nguồn đã đổi?)',
    );
  });

  it('bản en trong lô khác nguồn thì báo lỗi (nguồn đã đổi so với lúc dịch)', () => {
    const data = {
      Zottman_Curl: { en: ['Stand.', 'Curl the weights.'], vi: ['Đứng thẳng.', 'Cuốn tạ lên.'] },
    };
    expect(() => mergeTranslations([{ file: 'lo-01.json', data }], source)).toThrow(
      'lo-01.json, Zottman_Curl: bước 1 tiếng Anh khác nguồn',
    );
  });

  it('id không có trong nguồn thì báo lỗi', () => {
    const data = { Khong_Co: { en: ['x'], vi: ['y'] } };
    expect(() => mergeTranslations([{ file: 'lo-03.json', data }], source)).toThrow(
      'lo-03.json, Khong_Co: id không có trong nguồn',
    );
  });

  it('một id dịch ở hai lô thì báo lỗi', () => {
    expect(() =>
      mergeTranslations(
        [
          { file: 'lo-01.json', data: zottmanBatch },
          { file: 'lo-02.json', data: zottmanBatch },
        ],
        source,
      ),
    ).toThrow('lo-02.json, Zottman_Curl: đã dịch ở lo-01.json');
  });

  it('bước tiếng Việt rỗng thì báo lỗi cấu trúc', () => {
    const data = { Zottman_Curl: { en: ['Stand up.', 'Curl the weights.'], vi: ['Đứng.', ' '] } };
    expect(() => mergeTranslations([{ file: 'lo-01.json', data }], source)).toThrow(
      'lo-01.json sai cấu trúc ở: Zottman_Curl.vi.1',
    );
  });

  it('không nhận bản dịch cho bài viết tay đã có bước song ngữ', () => {
    const bench = raw('Barbell_Bench_Press_-_Medium_Grip', ['Lie back.']);
    const data = { 'Barbell_Bench_Press_-_Medium_Grip': { en: ['Lie back.'], vi: ['Nằm xuống.'] } };
    expect(() => mergeTranslations([{ file: 'lo-01.json', data }], [bench])).toThrow(
      'lo-01.json, Barbell_Bench_Press_-_Medium_Grip: bài viết tay đã có bản Việt, không dịch đè',
    );
  });
});

describe('bài viết tay', () => {
  it('giữ bản Việt viết tay dù bản dịch có id đó', () => {
    const bench = raw('Barbell_Bench_Press_-_Medium_Grip', ['Lie back.']);
    const catalog = buildCatalog([bench], new Map([[bench.id, ['Nằm xuống.']]]));
    const steps = catalog.exercises.find((e) => e.id === bench.id)?.steps ?? [];
    expect(steps[0]?.title?.en).toBe('Set up');
    expect(steps.map((s) => s.text.vi)).not.toContain('Nằm xuống.');
  });
});

describe('missingTranslations', () => {
  it('liệt kê bài chưa dịch, bỏ qua bài viết tay đã có bước', () => {
    const bench = raw('Barbell_Bench_Press_-_Medium_Grip', ['Lie back.']);
    const stepsVi = new Map([['Zottman_Curl', ['Đứng thẳng.', 'Cuốn tạ lên.']]]);
    expect(missingTranslations([zottman, concentration, bench], stepsVi)).toEqual([
      'Concentration_Curls',
    ]);
  });

  it('không tính bài nguồn không có bước nào (không dịch được, cần viết bước)', () => {
    const empty = raw('Iron_Cross_Probe', ['', '  ']);
    expect(missingTranslations([concentration, empty], new Map())).toEqual(['Concentration_Curls']);
  });
});

describe('missingSteps', () => {
  it('liệt kê bài nguồn không còn bước nào sau khi bỏ bước rỗng, trừ bài viết tay đã có bước', () => {
    const empty = raw('Iron_Cross_Probe', ['', '  ']);
    const none = raw('No_Steps_Probe', []);
    const curated = raw('Push_Press', []);
    expect(missingSteps([zottman, empty, none, curated])).toEqual([
      'Iron_Cross_Probe',
      'No_Steps_Probe',
    ]);
  });
});

describe('readBatches', () => {
  it('đọc các file lo-*.json theo thứ tự tên, bỏ qua file khác', () => {
    const dir = mkdtempSync(join(tmpdir(), 'ban-dich-'));
    writeFileSync(join(dir, 'lo-02.json'), '{"B":{"en":["b"],"vi":["bê"]}}');
    writeFileSync(join(dir, 'lo-01.json'), '{"A":{"en":["a"],"vi":["a"]}}');
    writeFileSync(join(dir, 'ghi-chu.md'), '#');
    expect(readBatches(dir)).toEqual([
      { file: 'lo-01.json', data: { A: { en: ['a'], vi: ['a'] } } },
      { file: 'lo-02.json', data: { B: { en: ['b'], vi: ['bê'] } } },
    ]);
  });

  it('một id xuất hiện hai lần trong cùng một file lô thì báo lỗi', () => {
    const dir = mkdtempSync(join(tmpdir(), 'ban-dich-'));
    writeFileSync(
      join(dir, 'lo-01.json'),
      '{"A":{"en":["a"],"vi":["a"]},"B":{"en":["b"],"vi":["b"]},"A":{"en":["a"],"vi":["á"]}}',
    );
    expect(() => readBatches(dir)).toThrow('lo-01.json: id A xuất hiện 2 lần');
  });

  it('khoá trùng ở cấp sâu hơn hay trong chuỗi không bị tính là id trùng', () => {
    const dir = mkdtempSync(join(tmpdir(), 'ban-dich-'));
    writeFileSync(
      join(dir, 'lo-01.json'),
      '{"A":{"en":["\\"A\\":"],"vi":["A"]},"B":{"en":["A"],"vi":["b"]}}',
    );
    expect(readBatches(dir)).toHaveLength(1);
  });

  it('ký tự thoát và dấu ngoặc trong chuỗi không làm lệch việc đếm id', () => {
    const dir = mkdtempSync(join(tmpdir(), 'ban-dich-'));
    // Id cấp 1 chứa \" và "}", chuỗi bước chứa "{" và "]": không được sinh id giả hay làm lệch độ sâu.
    writeFileSync(
      join(dir, 'lo-01.json'),
      '{"A\\"}":{"en":["{ ]"],"vi":["a"]},"B":{"en":["b"],"vi":["b"]},"B":{"en":["b"],"vi":["bê"]}}',
    );
    expect(() => readBatches(dir)).toThrow('lo-01.json: id B xuất hiện 2 lần');
    writeFileSync(
      join(dir, 'lo-01.json'),
      '{"A\\"}":{"en":["{ ]"],"vi":["a"]},"B":{"en":["b"],"vi":["b"]}}',
    );
    expect(readBatches(dir)[0]?.data).toEqual({
      'A"}': { en: ['{ ]'], vi: ['a'] },
      B: { en: ['b'], vi: ['b'] },
    });
  });

  it('file lô không phải JSON hợp lệ thì báo kèm tên file', () => {
    const dir = mkdtempSync(join(tmpdir(), 'ban-dich-'));
    writeFileSync(join(dir, 'lo-07.json'), '{"A": {"en": ["a"] "vi": ["a"]}}');
    expect(() => readBatches(dir)).toThrow(/^lo-07\.json: JSON lỗi:/);
  });
});
