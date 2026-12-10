import { getExercises } from '@/lib/exercise-catalog';
import { MUSCLES, type Muscle, type MuscleGroup } from '@/lib/exercise-catalog/schema';

import {
  BODY_SIDES,
  DISABLED_SLUGS,
  REGION_FOR_MUSCLE,
  SLUGS_BY_SIDE,
  exerciseRegions,
  filterRegions,
  filtersForRegion,
  regionTarget,
} from '../logic/bodyMap';
import type { ExerciseFilters } from '../logic/filter';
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

  it('bất biến: mọi vùng trên hình đều HOẶC có nhóm cơ, HOẶC bị khoá — không có vùng lửng lơ', () => {
    for (const side of BODY_SIDES) {
      for (const slug of SLUGS_BY_SIDE[side]) {
        const mapped = regionTarget(slug, side) !== null;
        const locked = DISABLED_SLUGS.includes(slug);
        // Đúng một trong hai: vùng chạm được thì phải ra nhóm cơ; không ra nhóm thì phải bị khoá.
        expect({ side, slug, mapped, locked }).toEqual({ side, slug, mapped: !locked, locked });
      }
    }
  });

  it('mọi vùng có trong bảng đều không bị khoá', () => {
    for (const side of BODY_SIDES) {
      for (const slug of DISABLED_SLUGS) {
        expect(regionTarget(slug, side)).toBeNull();
      }
    }
  });

  it('mọi nhóm con mà bảng đặt ra đều có trong SUB_GROUPS_BY_GROUP của nhóm đó', () => {
    // Duyệt MỌI vùng của cả hai mặt, không phải danh sách viết tay: nếu sau này thêm một vùng
    // với nhóm con lạ thì `filtersForRegion` sẽ đặt một bộ lọc mà hàng chip không bao giờ hiện,
    // người dùng chỉ xoá được bằng "Xoá lọc". Test này phải bắt được ngay.
    for (const side of BODY_SIDES) {
      for (const slug of SLUGS_BY_SIDE[side]) {
        const target = regionTarget(slug, side);
        if (target?.subGroup != null) {
          expect({ slug, side, sub: target.subGroup, hopLe: true }).toEqual({
            slug,
            side,
            sub: target.subGroup,
            hopLe: SUB_GROUPS_BY_GROUP[target.group]?.includes(target.subGroup) ?? false,
          });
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

describe('exerciseRegions: tô vùng cơ của một bài (YC-20)', () => {
  const byId = (id: string) => {
    const e = all.find((x) => x.id === id);
    if (e === undefined) throw new Error(`Không có bài ${id}`);
    return e;
  };

  it('bench press: chest mức 1 (đậm); deltoids và triceps mức 2 (nhạt)', () => {
    expect(exerciseRegions(byId('Barbell_Bench_Press_-_Medium_Grip'))).toEqual([
      { slug: 'chest', intensity: 1 },
      { slug: 'deltoids', intensity: 2 },
      { slug: 'triceps', intensity: 2 },
    ]);
  });

  it('cơ vừa là chính vừa là phụ thì tô đậm, không lặp vùng', () => {
    const e = {
      ...byId('Barbell_Bench_Press_-_Medium_Grip'),
      secondaryMuscles: ['chest', 'triceps'] as const,
    };
    expect(exerciseRegions(e)).toEqual([
      { slug: 'chest', intensity: 1 },
      { slug: 'triceps', intensity: 2 },
    ]);
  });

  it('nhiều cơ cùng ra một vùng thì chỉ một mục', () => {
    const e = {
      ...byId('Barbell_Bench_Press_-_Medium_Grip'),
      primaryMuscles: ['lats', 'middle back'] as const,
      secondaryMuscles: [] as const,
    };
    expect(exerciseRegions(e)).toEqual([{ slug: 'upper-back', intensity: 1 }]);
  });

  it('cardio:run không có vùng nào', () => {
    expect(exerciseRegions(byId('cardio:run'))).toEqual([]);
  });

  it('trên dữ liệu thật, mọi bài không phải cardio thuần đều có ít nhất một vùng', () => {
    const withoutRegions = all
      .filter((e) => exerciseRegions(e).length === 0)
      .filter((e) =>
        [...e.primaryMuscles, ...e.secondaryMuscles].some((m) => m !== 'cardiovascular system'),
      );
    expect(withoutRegions).toEqual([]);
  });
});

describe('filterRegions: tô vùng đang lọc trên bản đồ (YC-19)', () => {
  const base = {
    query: '',
    kind: null,
    group: null,
    subGroup: null,
    equipment: [],
    levels: [],
    compoundOnly: false,
  } as const;

  it('Lưng + Lưng dưới chỉ tô lower-back', () => {
    expect(filterRegions({ ...base, group: 'Back', subGroup: 'Lower back' }, 'back')).toEqual([
      { slug: 'lower-back', intensity: 1 },
    ]);
  });

  it('chỉ Lưng (không nhóm con) tô trapezius, upper-back và lower-back', () => {
    const slugs = filterRegions({ ...base, group: 'Back', subGroup: null }, 'back').map(
      (r) => r.slug,
    );
    expect(slugs.sort()).toEqual(['lower-back', 'trapezius', 'upper-back']);
  });

  it('Vai + Vai sau: mặt trước không tô gì, mặt sau tô deltoids', () => {
    const f = { ...base, group: 'Shoulders', subGroup: 'Rear delts' } as const;
    expect(filterRegions(f, 'front')).toEqual([]);
    expect(filterRegions(f, 'back')).toEqual([{ slug: 'deltoids', intensity: 1 }]);
  });

  it('Vai + Vai trước: mặt trước tô deltoids, mặt sau không tô gì', () => {
    const f = { ...base, group: 'Shoulders', subGroup: 'Front delts' } as const;
    expect(filterRegions(f, 'front')).toEqual([{ slug: 'deltoids', intensity: 1 }]);
    expect(filterRegions(f, 'back')).toEqual([]);
  });

  it('không có bộ lọc nhóm cơ thì không tô gì, kể cả khi đang tìm theo chữ', () => {
    const withQuery: ExerciseFilters = { ...base, query: 'bench' };
    expect(filterRegions(base, 'front')).toEqual([]);
    expect(filterRegions(withQuery, 'front')).toEqual([]);
  });

  it('nhóm có vùng ở cả hai mặt: Tay sau tô ở mặt trước và mặt sau', () => {
    expect(filterRegions({ ...base, group: 'Triceps' }, 'front')).toEqual([
      { slug: 'triceps', intensity: 1 },
    ]);
    expect(filterRegions({ ...base, group: 'Triceps' }, 'back')).toEqual([
      { slug: 'triceps', intensity: 1 },
    ]);
  });

  it('nhóm không có vùng nào (Full Body) thì không tô gì', () => {
    expect(filterRegions({ ...base, group: 'Full Body' }, 'front')).toEqual([]);
    expect(filterRegions({ ...base, group: 'Full Body' }, 'back')).toEqual([]);
  });
});

describe('SLUGS_BY_SIDE: vùng có trên từng mặt', () => {
  it('mặt trước không có vùng lưng và mông, mặt sau không có vùng ngực và bụng', () => {
    expect(SLUGS_BY_SIDE.front).not.toContain('upper-back');
    expect(SLUGS_BY_SIDE.front).not.toContain('lower-back');
    expect(SLUGS_BY_SIDE.front).not.toContain('gluteal');
    expect(SLUGS_BY_SIDE.front).not.toContain('hamstring');
    expect(SLUGS_BY_SIDE.back).not.toContain('chest');
    expect(SLUGS_BY_SIDE.back).not.toContain('abs');
    expect(SLUGS_BY_SIDE.back).not.toContain('obliques');
    expect(SLUGS_BY_SIDE.back).not.toContain('quadriceps');
  });

  it('chỉ Lưng ở mặt trước chỉ tô trapezius', () => {
    expect(filterRegions({ group: 'Back', subGroup: null }, 'front')).toEqual([
      { slug: 'trapezius', intensity: 1 },
    ]);
  });

  it('Lưng + Lưng dưới ở mặt trước không tô gì', () => {
    expect(filterRegions({ group: 'Back', subGroup: 'Lower back' }, 'front')).toEqual([]);
  });
});

describe('filterRegions: nhóm con không ứng vùng nào thì tô nhạt vùng của nhóm (YC-19)', () => {
  // Chủ dự án chốt 2026-12-10: thu hẹp bộ lọc không được làm bản đồ trắng. Nhóm con nào không ứng
  // với vùng nào trên hình thì vẫn tô vùng của nhóm, nhưng ở mức 2 (nhạt) để báo "gần đúng".
  it('Ngực + Ngực trên: mặt trước tô nhạt chest, mặt sau không có vùng ngực nên trống', () => {
    const f = { group: 'Chest', subGroup: 'Upper chest' } as const;
    expect(filterRegions(f, 'front')).toEqual([{ slug: 'chest', intensity: 2 }]);
    expect(filterRegions(f, 'back')).toEqual([]);
  });

  it('Vai + Vai giữa: cả hai mặt tô nhạt deltoids', () => {
    const f = { group: 'Shoulders', subGroup: 'Side delts' } as const;
    expect(filterRegions(f, 'front')).toEqual([{ slug: 'deltoids', intensity: 2 }]);
    expect(filterRegions(f, 'back')).toEqual([{ slug: 'deltoids', intensity: 2 }]);
  });

  it('Mông + Hông ngoài: mặt sau tô nhạt gluteal, mặt trước trống', () => {
    const f = { group: 'Glutes', subGroup: 'Abductors' } as const;
    expect(filterRegions(f, 'back')).toEqual([{ slug: 'gluteal', intensity: 2 }]);
    expect(filterRegions(f, 'front')).toEqual([]);
  });

  it('nhóm con CÓ ứng vùng thì vẫn tô đậm, và mặt không có vùng đó vẫn trống', () => {
    // Vai sau ứng với deltoids ở mặt sau, nên KHÔNG được rơi vào nhánh tô nhạt ở mặt trước.
    const f = { group: 'Shoulders', subGroup: 'Rear delts' } as const;
    expect(filterRegions(f, 'back')).toEqual([{ slug: 'deltoids', intensity: 1 }]);
    expect(filterRegions(f, 'front')).toEqual([]);
  });

  it('nhóm vốn không có vùng nào (Core) thì vẫn trống, dù có nhóm con hay không', () => {
    expect(filterRegions({ group: 'Core', subGroup: null }, 'front')).toEqual([]);
    expect(filterRegions({ group: 'Core', subGroup: 'Obliques' }, 'front')).toEqual([]);
    expect(filterRegions({ group: 'Core', subGroup: 'Lower back' }, 'back')).toEqual([]);
  });

  it('bất biến: nhóm nào có vùng thì mọi nhóm con của nhóm đó cũng tô được ở ít nhất một mặt', () => {
    for (const [group, subs] of Object.entries(SUB_GROUPS_BY_GROUP)) {
      const nhomCoVung = BODY_SIDES.some(
        (side) => filterRegions({ group: group as MuscleGroup, subGroup: null }, side).length > 0,
      );
      if (!nhomCoVung) continue;
      for (const sub of subs ?? []) {
        const coTo = BODY_SIDES.some(
          (side) => filterRegions({ group: group as MuscleGroup, subGroup: sub }, side).length > 0,
        );
        expect({ group, sub, coTo }).toEqual({ group, sub, coTo: true });
      }
    }
  });
});
