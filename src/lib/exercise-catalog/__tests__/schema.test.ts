import {
  exerciseCatalogSchema,
  exerciseSchema,
  type Exercise,
  type ExerciseCatalog,
} from '../schema';

function validExercise(overrides: Partial<Exercise> = {}): Exercise {
  return {
    id: 'Barbell_Bench_Press_-_Medium_Grip',
    name: 'Barbell Bench Press',
    kind: 'strength',
    category: 'strength',
    groups: ['Chest'],
    subGroups: [],
    primaryMuscles: ['chest'],
    secondaryMuscles: ['shoulders', 'triceps'],
    equipment: 'Barbell',
    equipmentLabel: { en: 'Barbell, bench', vi: 'Thanh đòn, ghế' },
    level: 'Beginner',
    mechanic: 'Compound',
    force: 'push',
    description: { en: 'A horizontal push.', vi: 'Bài đẩy ngang.' },
    steps: [
      { title: { en: 'Set up', vi: 'Chuẩn bị' }, text: { en: 'Lie down.', vi: 'Nằm xuống.' } },
    ],
    mistakes: [{ en: 'Bouncing the bar', vi: 'Nảy thanh đòn' }],
    safety: { en: 'Use a spotter.', vi: 'Nhờ người hỗ trợ.' },
    breathing: { en: 'Exhale as you press.', vi: 'Thở ra khi đẩy.' },
    recommendation: {
      text: { en: '3 × 8–10', vi: '3 × 8–10' },
      rest: { en: '2 min', vi: '2 phút' },
      reps: { en: '8–10', vi: '8–10' },
      restSec: 120,
    },
    ...overrides,
  };
}

function validCatalog(exercises: Exercise[] = [validExercise()]): ExerciseCatalog {
  return {
    schemaVersion: 1,
    source: {
      name: 'free-exercise-db',
      url: 'https://github.com/yuhonas/free-exercise-db',
      license: 'Unlicense',
      commit: 'f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5',
    },
    exercises,
  };
}

function issuePaths(result: { success: boolean; error?: { issues: { path: PropertyKey[] }[] } }) {
  return (result.error?.issues ?? []).map((i) => i.path.join('.'));
}

describe('exerciseSchema', () => {
  it('nhận một bài đầy đủ', () => {
    expect(exerciseSchema.safeParse(validExercise()).success).toBe(true);
  });

  it('báo đường dẫn trường khi thiếu safety', () => {
    const { safety: _omit, ...rest } = validExercise();
    const result = exerciseSchema.safeParse(rest);
    expect(result.success).toBe(false);
    expect(issuePaths(result)).toContain('safety');
  });

  it('từ chối bản tiếng Việt rỗng', () => {
    const result = exerciseSchema.safeParse(
      validExercise({ safety: { en: 'Use a spotter.', vi: '  ' } }),
    );
    expect(issuePaths(result)).toContain('safety.vi');
  });

  it('từ chối bước thiếu bản tiếng Việt', () => {
    const result = exerciseSchema.safeParse({
      ...validExercise(),
      steps: [{ text: { en: 'Lie down.' } }],
    });
    expect(issuePaths(result)).toContain('steps.0.text.vi');
  });

  it('từ chối danh sách bước, lỗi thường gặp hoặc nhóm cơ rỗng', () => {
    const result = exerciseSchema.safeParse(validExercise({ steps: [], mistakes: [], groups: [] }));
    expect(issuePaths(result)).toEqual(expect.arrayContaining(['steps', 'mistakes', 'groups']));
  });

  it('từ chối mã không có trong danh sách', () => {
    const result = exerciseSchema.safeParse({ ...validExercise(), kind: 'yoga' });
    expect(issuePaths(result)).toContain('kind');
  });

  it('từ chối khoá lạ như images', () => {
    const result = exerciseSchema.safeParse({ ...validExercise(), images: ['a/0.jpg'] });
    expect(result.success).toBe(false);
  });

  it.each([
    'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/a/0.jpg',
    'http://example.com/a.png',
    '../outside.png',
    '/abs/path.png',
  ])('từ chối illustration không phải đường dẫn tương đối trong assets: %s', (illustration) => {
    const result = exerciseSchema.safeParse(validExercise({ illustration }));
    expect(issuePaths(result)).toContain('illustration');
  });

  it('nhận illustration là đường dẫn tương đối trong assets', () => {
    const result = exerciseSchema.safeParse(
      validExercise({ illustration: 'assets/illustrations/bench-press.png' }),
    );
    expect(result.success).toBe(true);
  });

  it('nhận nameVi tuỳ chọn, từ chối nameVi rỗng', () => {
    expect(exerciseSchema.safeParse(validExercise({ nameVi: 'Chạy bộ' })).success).toBe(true);
    expect(issuePaths(exerciseSchema.safeParse(validExercise({ nameVi: ' ' })))).toContain(
      'nameVi',
    );
  });
});

describe('exerciseCatalogSchema', () => {
  it('nhận danh mục hợp lệ', () => {
    expect(exerciseCatalogSchema.safeParse(validCatalog()).success).toBe(true);
  });

  it('báo lỗi khi thiếu giấy phép nguồn', () => {
    const catalog = validCatalog();
    const result = exerciseCatalogSchema.safeParse({
      ...catalog,
      source: { ...catalog.source, license: undefined },
    });
    expect(issuePaths(result)).toContain('source.license');
  });

  it('báo lỗi khi trùng id', () => {
    const result = exerciseCatalogSchema.safeParse(
      validCatalog([validExercise(), validExercise({ name: 'Bench khác' })]),
    );
    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toContain('Barbell_Bench_Press_-_Medium_Grip');
  });
});
