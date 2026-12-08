/**
 * @jest-environment node
 */
import {
  equipmentOf,
  groupsOf,
  kindOf,
  levelOf,
  mechanicOf,
  type ClassifyInput,
} from '../classify.ts';

function input(overrides: Partial<ClassifyInput> = {}): ClassifyInput {
  return {
    name: 'Probe',
    category: 'strength',
    force: 'push',
    mechanic: 'isolation',
    primaryMuscles: ['chest'],
    secondaryMuscles: [],
    ...overrides,
  };
}

describe('kindOf', () => {
  it.each([
    ['stretching', 'mobility'],
    ['cardio', 'cardio'],
    ['strength', 'strength'],
    ['powerlifting', 'strength'],
    ['plyometrics', 'strength'],
    ['olympic weightlifting', 'strength'],
    ['strongman', 'strength'],
  ] as const)('%s → %s', (category, kind) => {
    expect(kindOf(category)).toBe(kind);
  });
});

describe('groupsOf', () => {
  it('ánh xạ cơ chính sang nhóm, không lặp', () => {
    expect(groupsOf(input({ primaryMuscles: ['lats', 'middle back', 'traps'] }))).toEqual(['Back']);
  });

  it('adductors thuộc Quadriceps, abductors thuộc Glutes, lower back thuộc Core và Back', () => {
    expect(groupsOf(input({ primaryMuscles: ['adductors'] }))).toEqual(['Quadriceps']);
    expect(groupsOf(input({ primaryMuscles: ['abductors'] }))).toEqual(['Glutes']);
    expect(groupsOf(input({ primaryMuscles: ['lower back'] }))).toEqual(['Core', 'Back']);
  });

  it('thêm Core cho bài bụng giữ tĩnh hoặc có tên plank, hold, carry…', () => {
    expect(groupsOf(input({ primaryMuscles: ['abdominals'], force: 'static' }))).toEqual([
      'Abs',
      'Core',
    ]);
    expect(
      groupsOf(input({ name: 'Front Plank', primaryMuscles: ['abdominals'], force: 'pull' })),
    ).toEqual(['Abs', 'Core']);
    expect(
      groupsOf(input({ name: 'Crunch', primaryMuscles: ['abdominals'], force: 'pull' })),
    ).toEqual(['Abs']);
  });

  it('thêm Full Body cho olympic weightlifting và strongman', () => {
    expect(
      groupsOf(input({ category: 'olympic weightlifting', primaryMuscles: ['quadriceps'] })),
    ).toEqual(['Quadriceps', 'Full Body']);
    expect(groupsOf(input({ category: 'strongman', primaryMuscles: ['quadriceps'] }))).toEqual([
      'Quadriceps',
      'Full Body',
    ]);
  });

  it('thêm Full Body cho bài compound có cả nhóm trên, nhóm dưới và từ 5 nhóm trở lên', () => {
    const full = input({
      mechanic: 'compound',
      primaryMuscles: ['quadriceps'],
      secondaryMuscles: ['glutes', 'hamstrings', 'shoulders', 'lower back'],
    });
    expect(groupsOf(full)).toEqual(['Quadriceps', 'Full Body']);

    const fourGroups = input({
      mechanic: 'compound',
      primaryMuscles: ['quadriceps'],
      secondaryMuscles: ['glutes', 'hamstrings', 'shoulders'],
    });
    expect(groupsOf(fourGroups)).toEqual(['Quadriceps']);
  });

  it('không có cơ chính thì là Full Body', () => {
    expect(groupsOf(input({ primaryMuscles: [] }))).toEqual(['Full Body']);
  });
});

describe('equipmentOf, levelOf, mechanicOf', () => {
  it.each([
    ['barbell', 'Barbell'],
    ['dumbbell', 'Dumbbells'],
    ['body only', 'Bodyweight'],
    ['kettlebells', 'Kettlebell'],
    ['foam roll', 'Foam roller'],
    ['e-z curl bar', 'EZ bar'],
    ['other', 'Other'],
    [null, 'None'],
  ] as const)('dụng cụ %s → %s', (raw, code) => {
    expect(equipmentOf(raw)).toBe(code);
  });

  it('đổi độ khó expert thành Advanced', () => {
    expect(levelOf('beginner')).toBe('Beginner');
    expect(levelOf('intermediate')).toBe('Intermediate');
    expect(levelOf('expert')).toBe('Advanced');
  });

  it('đổi cơ chế, giữ null', () => {
    expect(mechanicOf('compound')).toBe('Compound');
    expect(mechanicOf('isolation')).toBe('Isolation');
    expect(mechanicOf(null)).toBeNull();
  });
});
