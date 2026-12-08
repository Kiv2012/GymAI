/**
 * @jest-environment node
 */
import {
  equipmentOf,
  groupsOf,
  kindOf,
  levelOf,
  mechanicOf,
  subGroupsOf,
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

describe('subGroupsOf', () => {
  const base = {
    kind: 'strength' as const,
    force: 'push' as const,
    groups: ['Shoulders'] as const,
    primaryMuscles: ['shoulders'] as const,
  };

  it('bài không phải strength thì không có nhóm cơ con', () => {
    expect(subGroupsOf({ ...base, name: 'Rear Delt Stretch', kind: 'mobility' })).toEqual([]);
  });

  it.each([
    ['Reverse Flyes', 'Rear delts'],
    ['Face Pull', 'Rear delts'],
    ['Side Lateral Raise', 'Side delts'],
    ['Upright Barbell Row', 'Side delts'],
    ['Seated Barbell Military Press', 'Front delts'],
  ])('vai: %s → %s', (name, sub) => {
    expect(subGroupsOf({ ...base, name })).toEqual([sub]);
  });

  it('vai có thể vừa Side vừa Front', () => {
    expect(subGroupsOf({ ...base, name: 'Front Lateral Raise' })).toEqual([
      'Side delts',
      'Front delts',
    ]);
  });

  it('vai không khớp tên: bài kéo có row/fly/raise là Rear, còn lại là Front', () => {
    expect(subGroupsOf({ ...base, name: 'Cable Row Thing', force: 'pull' })).toEqual([
      'Rear delts',
    ]);
    expect(subGroupsOf({ ...base, name: 'Arm Circles', force: 'pull' })).toEqual(['Front delts']);
  });

  it('Lats cho cơ xô hoặc pull-up/pulldown trong nhóm Back; không thêm Upper back cho pull-up', () => {
    expect(
      subGroupsOf({ ...base, name: 'Pullups', primaryMuscles: ['middle back'], groups: ['Back'] }),
    ).toEqual(['Lats']);
    expect(
      subGroupsOf({
        ...base,
        name: 'Seated Row',
        primaryMuscles: ['middle back'],
        groups: ['Back'],
      }),
    ).toEqual(['Upper back']);
  });

  it('Lower back, Upper chest, Obliques, Adductors, Abductors', () => {
    expect(
      subGroupsOf({
        ...base,
        name: 'Hyperextensions',
        primaryMuscles: ['lower back'],
        groups: ['Core', 'Back'],
      }),
    ).toEqual(['Lower back']);
    expect(
      subGroupsOf({
        ...base,
        name: 'Incline Dumbbell Press',
        primaryMuscles: ['chest'],
        groups: ['Chest'],
      }),
    ).toEqual(['Upper chest']);
    expect(
      subGroupsOf({
        ...base,
        name: 'Incline Push-Up',
        primaryMuscles: ['chest'],
        groups: ['Chest'],
      }),
    ).toEqual([]);
    expect(
      subGroupsOf({
        ...base,
        name: 'Russian Twist',
        primaryMuscles: ['abdominals'],
        groups: ['Abs'],
      }),
    ).toEqual(['Obliques']);
    expect(
      subGroupsOf({
        ...base,
        name: 'Adductor',
        primaryMuscles: ['adductors'],
        groups: ['Quadriceps'],
      }),
    ).toEqual(['Adductors']);
    expect(
      subGroupsOf({ ...base, name: 'Clam', primaryMuscles: ['abductors'], groups: ['Glutes'] }),
    ).toEqual(['Abductors']);
  });
});
