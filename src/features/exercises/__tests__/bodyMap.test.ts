import { getExercises } from '@/lib/exercise-catalog';
import { MUSCLES, type Muscle } from '@/lib/exercise-catalog/schema';

import {
  BODY_SIDES,
  DISABLED_SLUGS,
  REGION_FOR_MUSCLE,
  filtersForRegion,
  regionTarget,
} from '../logic/bodyMap';
import { SUB_GROUPS_BY_GROUP } from '../logic/subGroups';

const all = getExercises();

describe('regionTarget: bảng vùng → nhóm cơ (YC-19)', () => {
  it.each([
    ['chest', 'front', 'Chest', null],
    ['deltoids', 'front', 'Shoulders', 'Front delts'],
    ['deltoids', 'back', 'Shoulders', 'Rear delts'],
    ['biceps', 'front', 'Biceps', null],
    ['triceps', 'front', 'Triceps', null],
    ['triceps', 'back', 'Triceps', null],
    ['forearm', 'front', 'Forearms', null],
    ['forearm', 'back', 'Forearms', null],
    ['abs', 'front', 'Abs', null],
    ['obliques', 'front', 'Abs', 'Obliques'],
    ['trapezius', 'front', 'Back', 'Upper back'],
    ['trapezius', 'back', 'Back', 'Upper back'],
    ['upper-back', 'back', 'Back', 'Lats'],
    ['lower-back', 'back', 'Back', 'Lower back'],
    ['quadriceps', 'front', 'Quadriceps', null],
    ['adductors', 'front', 'Quadriceps', 'Adductors'],
    ['adductors', 'back', 'Quadriceps', 'Adductors'],
    ['hamstring', 'back', 'Hamstrings', null],
    ['gluteal', 'back', 'Glutes', null],
    ['calves', 'front', 'Calves', null],
    ['calves', 'back', 'Calves', null],
    ['tibialis', 'front', 'Calves', null],
  ] as const)('%s ở mặt %s → %s / %s', (slug, side, group, subGroup) => {
    expect(regionTarget(slug, side)).toEqual({ group, subGroup });
  });

  it('deltoids cho nhóm con khác nhau ở hai mặt', () => {
    expect(regionTarget('deltoids', 'front')?.subGroup).toBe('Front delts');
    expect(regionTarget('deltoids', 'back')?.subGroup).toBe('Rear delts');
  });

  it.each(['head', 'hair', 'hands', 'feet', 'knees', 'ankles', 'neck'] as const)(
    'vùng %s không có trong bảng: cho null và nằm trong danh sách khoá',
    (slug) => {
      expect(regionTarget(slug, 'front')).toBeNull();
      expect(regionTarget(slug, 'back')).toBeNull();
      expect(DISABLED_SLUGS).toContain(slug);
    },
  );

  it('mọi vùng có trong bảng đều không bị khoá', () => {
    for (const side of BODY_SIDES) {
      for (const slug of DISABLED_SLUGS) {
        expect(regionTarget(slug, side)).toBeNull();
      }
    }
  });

  it('mọi nhóm con mà bảng đặt ra đều có trong SUB_GROUPS_BY_GROUP của nhóm đó', () => {
    const slugs = [
      'chest',
      'deltoids',
      'obliques',
      'trapezius',
      'upper-back',
      'lower-back',
      'adductors',
    ] as const;
    for (const side of BODY_SIDES) {
      for (const slug of slugs) {
        const target = regionTarget(slug, side);
        if (target?.subGroup) {
          expect(SUB_GROUPS_BY_GROUP[target.group]).toContain(target.subGroup);
        }
      }
    }
  });
});

describe('filtersForRegion: đặt bộ lọc khi chạm vùng (YC-19)', () => {
  const base = {
    query: 'abc',
    kind: null,
    group: null,
    subGroup: null,
    equipment: [],
    levels: [],
    compoundOnly: false,
  } as const;

  it('đặt nhóm và nhóm con, giữ nguyên các bộ lọc khác', () => {
    const next = filtersForRegion(
      { ...base, kind: 'strength', compoundOnly: true },
      'deltoids',
      'back',
      all,
    );
    expect(next).toEqual({
      ...base,
      kind: 'strength',
      compoundOnly: true,
      group: 'Shoulders',
      subGroup: 'Rear delts',
    });
  });

  it('chỉ đặt nhóm khi nhóm con không có bài trong loại đang chọn: Giãn cơ + ngực', () => {
    const stretching = all.filter((e) => e.category === 'stretching');
    expect(
      stretching.some((e) => e.groups.includes('Chest') && e.subGroups.includes('Upper chest')),
    ).toBe(false);
    const next = filtersForRegion({ ...base, kind: 'mobility' }, 'chest', 'front', all);
    expect(next.group).toBe('Chest');
    expect(next.subGroup).toBeNull();
  });

  it('Sức mạnh + deltoids mặt sau đặt cả Vai và Vai sau', () => {
    const next = filtersForRegion({ ...base, kind: 'strength' }, 'deltoids', 'back', all);
    expect(next).toMatchObject({ group: 'Shoulders', subGroup: 'Rear delts' });
  });

  it('vùng bị khoá thì không đổi bộ lọc', () => {
    const f = { ...base, group: 'Chest' } as const;
    expect(filtersForRegion(f, 'head', 'front', all)).toBe(f);
  });
});

describe('REGION_FOR_MUSCLE: bảng cơ → vùng (YC-20)', () => {
  it.each([
    ['chest', 'chest'],
    ['shoulders', 'deltoids'],
    ['biceps', 'biceps'],
    ['triceps', 'triceps'],
    ['forearms', 'forearm'],
    ['abdominals', 'abs'],
    ['traps', 'trapezius'],
    ['lats', 'upper-back'],
    ['middle back', 'upper-back'],
    ['lower back', 'lower-back'],
    ['quadriceps', 'quadriceps'],
    ['adductors', 'adductors'],
    ['hamstrings', 'hamstring'],
    ['glutes', 'gluteal'],
    ['abductors', 'gluteal'],
    ['calves', 'calves'],
    ['neck', 'neck'],
  ] as const)('%s → %s', (muscle, slug) => {
    expect(REGION_FOR_MUSCLE[muscle]).toBe(slug);
  });

  it('cardiovascular system không có vùng', () => {
    expect(REGION_FOR_MUSCLE['cardiovascular system']).toBeUndefined();
  });

  it('mọi cơ trong MUSCLES (trừ cardiovascular system) đều có vùng', () => {
    const missing = MUSCLES.filter(
      (m: Muscle) => m !== 'cardiovascular system' && REGION_FOR_MUSCLE[m] === undefined,
    );
    expect(missing).toEqual([]);
  });
});
