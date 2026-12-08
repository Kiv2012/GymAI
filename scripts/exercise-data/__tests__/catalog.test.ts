/**
 * @jest-environment node
 */
import { buildCatalog, serializeCatalog, validateCatalog } from '../catalog.ts';
import type { RawExercise } from '../source.ts';

function raw(overrides: Partial<RawExercise> = {}): RawExercise {
  return {
    id: 'Zottman_Curl',
    name: 'Zottman Curl',
    force: 'pull',
    level: 'intermediate',
    mechanic: 'isolation',
    equipment: 'dumbbell',
    primaryMuscles: ['biceps'],
    secondaryMuscles: ['forearms'],
    instructions: ['Stand up.', 'Curl the weights.'],
    category: 'strength',
    images: ['Zottman_Curl/0.jpg'],
    ...overrides,
  };
}

const zottmanVi = ['Đứng thẳng.', 'Cuốn tạ lên.'];
const benchRaw = raw({
  id: 'Barbell_Bench_Press_-_Medium_Grip',
  name: 'Barbell Bench Press - Medium Grip',
  force: 'push',
  level: 'beginner',
  mechanic: 'compound',
  equipment: 'barbell',
  primaryMuscles: ['chest'],
  secondaryMuscles: ['shoulders', 'triceps'],
  instructions: ['Lie back.'],
});

function build(rawList: RawExercise[] = [raw()], stepsVi = new Map([['Zottman_Curl', zottmanVi]])) {
  return buildCatalog(rawList, stepsVi);
}

describe('buildCatalog', () => {
  it('ghép bài thô, bài bổ sung; qua schema; có nguồn đầy đủ', () => {
    const catalog = build();
    expect(catalog.exercises).toHaveLength(1 + 13);
    expect(catalog.source).toEqual({
      name: 'free-exercise-db',
      url: 'https://github.com/yuhonas/free-exercise-db',
      license: 'Unlicense',
      commit: 'f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5',
    });
    expect(validateCatalog(catalog)).toBe(catalog);
  });

  it('làm giàu bài thô theo quy tắc, bỏ ảnh, ghép bước song ngữ', () => {
    const zottman = build().exercises.find((e) => e.id === 'Zottman_Curl');
    expect(zottman).toMatchObject({
      name: 'Zottman Curl',
      kind: 'strength',
      groups: ['Biceps'],
      equipment: 'Dumbbells',
      level: 'Intermediate',
      mechanic: 'Isolation',
      steps: [
        { text: { en: 'Stand up.', vi: 'Đứng thẳng.' } },
        { text: { en: 'Curl the weights.', vi: 'Cuốn tạ lên.' } },
      ],
    });
    expect(zottman).not.toHaveProperty('images');
    expect(zottman?.breathing).toBeDefined();
  });

  it('bài viết tay dùng nội dung viết tay, không cần bản dịch bước', () => {
    const bench = build([benchRaw], new Map()).exercises.find(
      (e) => e.id === 'Barbell_Bench_Press_-_Medium_Grip',
    );
    expect(bench?.name).toBe('Barbell Bench Press');
    expect(bench?.equipment).toBe('Barbell');
    expect(bench?.equipmentLabel?.vi).toBe('Thanh đòn, ghế');
    expect(bench?.steps[0]?.title?.en).toBe('Set up');
    expect(bench?.recommendation.restSec).toBe(150);
  });

  it('sắp theo tên, id duy nhất', () => {
    const names = build().exercises.map((e) => e.name);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b, 'en')));
  });

  it('bỏ bước rỗng của nguồn; bản dịch chỉ cần khớp các bước có chữ', () => {
    const zottman = build(
      [raw({ instructions: ['Stand up.', '', '  ', 'Curl the weights.'] })],
      new Map([['Zottman_Curl', zottmanVi]]),
    ).exercises.find((e) => e.id === 'Zottman_Curl');
    expect(zottman?.steps.map((s) => s.text.en)).toEqual(['Stand up.', 'Curl the weights.']);
  });

  it('báo id khi bài không viết tay mà nguồn không có bước nào', () => {
    expect(() => build([raw({ instructions: [''] })], new Map([['Zottman_Curl', []]]))).toThrow(
      /Zottman_Curl.*không có bước/,
    );
  });

  it('báo id khi thiếu bản dịch bước', () => {
    expect(() => build([raw()], new Map())).toThrow(/Zottman_Curl.*bản dịch/);
  });

  it('báo id và số bước khi bản dịch lệch số bước', () => {
    expect(() => build([raw()], new Map([['Zottman_Curl', ['Chỉ một bước.']]]))).toThrow(
      /Zottman_Curl.*1.*2/,
    );
  });

  it('báo lỗi khi trùng id với bài bổ sung', () => {
    expect(() => build([raw({ id: 'cardio:run' })], new Map([['cardio:run', zottmanVi]]))).toThrow(
      /cardio:run/,
    );
  });
});

describe('validateCatalog', () => {
  it('báo id bài và trường khi sai schema', () => {
    const catalog = build();
    const broken = {
      ...catalog,
      exercises: catalog.exercises.map((e) =>
        e.id === 'Zottman_Curl' ? { ...e, safety: { en: 'x', vi: '' } } : e,
      ),
    };
    expect(() => validateCatalog(broken)).toThrow(/Zottman_Curl.*safety\.vi/);
  });

  it('nhiều hơn 20 lỗi thì vẫn báo tổng số lỗi', () => {
    const catalog = build();
    const broken = {
      ...catalog,
      exercises: catalog.exercises.map((e) => ({ ...e, safety: { en: '', vi: '' } })),
    };
    // 14 bài, mỗi bài sai 2 trường: 28 lỗi, chỉ in 20.
    expect(() => validateCatalog(broken)).toThrow('… và 8 lỗi khác');
  });
});

describe('serializeCatalog', () => {
  it('gọi hai lần cho chuỗi giống hệt, kết thúc bằng xuống dòng, không có thời gian sinh', () => {
    const a = serializeCatalog(build());
    const b = serializeCatalog(build());
    expect(a).toBe(b);
    expect(a.endsWith('}\n')).toBe(true);
    expect(a).not.toMatch(/generatedAt|\d{4}-\d{2}-\d{2}T/);
    expect(a).not.toMatch(/\.jpg|raw\.githubusercontent/);
  });
});
