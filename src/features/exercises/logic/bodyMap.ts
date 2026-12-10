// Bản đồ cơ (YC-19, YC-20): nối vùng trên hình người của react-native-body-highlighter
// với nhóm cơ của bộ lọc và với cơ của từng bài.
//
// Vì sao hai bảng riêng:
// - `REGION_TARGETS` đi từ vùng người dùng chạm sang bộ lọc, nên một vùng chỉ ra một nhóm
//   (bộ lọc nhóm cơ chỉ chọn một, YC-13);
// - `REGION_FOR_MUSCLE` đi ngược lại, từ cơ của bài sang vùng để tô ở trang chi tiết,
//   nên nhiều cơ có thể dồn về một vùng (lats và middle back cùng ra `upper-back`).
import type { Exercise } from '@/lib/exercise-catalog';
import type { Muscle, MuscleGroup, SubGroup } from '@/lib/exercise-catalog/schema';

import type { ExerciseFilters } from './filter';

/** Mã vùng của thư viện. Giữ kiểu riêng để logic không phụ thuộc vào thư viện giao diện. */
export type BodySlug =
  | 'abs'
  | 'adductors'
  | 'ankles'
  | 'biceps'
  | 'calves'
  | 'chest'
  | 'deltoids'
  | 'feet'
  | 'forearm'
  | 'gluteal'
  | 'hair'
  | 'hamstring'
  | 'hands'
  | 'head'
  | 'knees'
  | 'lower-back'
  | 'neck'
  | 'obliques'
  | 'quadriceps'
  | 'tibialis'
  | 'trapezius'
  | 'triceps'
  | 'upper-back';

export type BodySide = 'front' | 'back';

export const BODY_SIDES: readonly BodySide[] = ['front', 'back'];

/** Nhóm (và nhóm con) mà một vùng trỏ tới. */
export type RegionTarget = { group: MuscleGroup; subGroup: SubGroup | null };

/**
 * Vùng → nhóm cơ, theo bảng YC-19.
 * `deltoids` khác nhau theo mặt: mặt trước là vai trước, mặt sau là vai sau.
 * Vùng không có ở đây thì không chạm được (xem `DISABLED_SLUGS`).
 */
const REGION_TARGETS: Partial<Record<BodySlug, RegionTarget | Record<BodySide, RegionTarget>>> = {
  chest: { group: 'Chest', subGroup: null },
  deltoids: {
    front: { group: 'Shoulders', subGroup: 'Front delts' },
    back: { group: 'Shoulders', subGroup: 'Rear delts' },
  },
  biceps: { group: 'Biceps', subGroup: null },
  triceps: { group: 'Triceps', subGroup: null },
  forearm: { group: 'Forearms', subGroup: null },
  abs: { group: 'Abs', subGroup: null },
  obliques: { group: 'Abs', subGroup: 'Obliques' },
  trapezius: { group: 'Back', subGroup: 'Upper back' },
  'upper-back': { group: 'Back', subGroup: 'Lats' },
  'lower-back': { group: 'Back', subGroup: 'Lower back' },
  quadriceps: { group: 'Quadriceps', subGroup: null },
  adductors: { group: 'Quadriceps', subGroup: 'Adductors' },
  hamstring: { group: 'Hamstrings', subGroup: null },
  gluteal: { group: 'Glutes', subGroup: null },
  calves: { group: 'Calves', subGroup: null },
  tibialis: { group: 'Calves', subGroup: null },
};

/**
 * Vùng có trên hình của từng mặt, theo tài sản của thư viện (`bodyFront`, `bodyBack`).
 * Dùng để không tô một vùng ở mặt không có nó, ví dụ `upper-back` ở mặt trước.
 * Test `BodyMap.test.tsx` đối chiếu bảng này với thư viện thật.
 */
export const SLUGS_BY_SIDE: Record<BodySide, readonly BodySlug[]> = {
  front: [
    'chest',
    'obliques',
    'abs',
    'biceps',
    'triceps',
    'neck',
    'trapezius',
    'deltoids',
    'adductors',
    'quadriceps',
    'knees',
    'tibialis',
    'calves',
    'forearm',
    'hands',
    'ankles',
    'feet',
    'head',
    'hair',
  ],
  back: [
    'neck',
    'trapezius',
    'deltoids',
    'upper-back',
    'triceps',
    'lower-back',
    'forearm',
    'gluteal',
    'adductors',
    'hamstring',
    'calves',
    'ankles',
    'feet',
    'hands',
    'head',
    'hair',
  ],
};

/** Vùng không ứng với nhóm cơ nào nên không chạm được (YC-19). */
export const DISABLED_SLUGS: readonly BodySlug[] = [
  'ankles',
  'feet',
  'hair',
  'hands',
  'head',
  'knees',
  'neck',
];

/** Nhóm (và nhóm con) của một vùng ở một mặt, hoặc `null` nếu vùng đó không chạm được. */
export function regionTarget(slug: BodySlug, side: BodySide): RegionTarget | null {
  const entry = REGION_TARGETS[slug];
  if (entry === undefined) return null;
  return 'group' in entry ? entry : entry[side];
}

/**
 * Bộ lọc sau khi chạm một vùng: đặt nhóm, và nhóm con khi nhóm con đó còn bài
 * trong loại bài đang chọn (cùng quy tắc hàng nhóm con của YC-13). Các bộ lọc khác giữ nguyên.
 * Vùng bị khoá thì trả về chính bộ lọc cũ.
 */
export function filtersForRegion(
  filters: ExerciseFilters,
  slug: BodySlug,
  side: BodySide,
  exercises: readonly Exercise[],
): ExerciseFilters {
  const target = regionTarget(slug, side);
  if (target === null) return filters;

  const { group, subGroup } = target;
  if (subGroup === null) return { ...filters, group, subGroup: null };

  const inKind =
    filters.kind === null ? exercises : exercises.filter((e) => e.kind === filters.kind);
  const hasExercises = inKind.some(
    (e) => e.groups.includes(group) && e.subGroups.includes(subGroup),
  );

  return { ...filters, group, subGroup: hasExercises ? subGroup : null };
}

/**
 * Cơ → vùng, theo bảng YC-20. Dùng để tô hình ở trang chi tiết.
 * `cardiovascular system` không có vùng nào, nên bài cardio thuần sẽ không hiện mục "Vùng cơ".
 */
export const REGION_FOR_MUSCLE: Partial<Record<Muscle, BodySlug>> = {
  chest: 'chest',
  shoulders: 'deltoids',
  biceps: 'biceps',
  triceps: 'triceps',
  forearms: 'forearm',
  abdominals: 'abs',
  traps: 'trapezius',
  lats: 'upper-back',
  'middle back': 'upper-back',
  'lower back': 'lower-back',
  quadriceps: 'quadriceps',
  adductors: 'adductors',
  hamstrings: 'hamstring',
  glutes: 'gluteal',
  abductors: 'gluteal',
  calves: 'calves',
  neck: 'neck',
};

/** Mức tô: 1 là đậm (cơ chính, hoặc vùng đang lọc), 2 là nhạt (cơ phụ). Khớp `colors` của thư viện. */
export type RegionIntensity = 1 | 2;

/** Một vùng cần tô và mức tô của nó. */
export type RegionHighlight = { slug: BodySlug; intensity: RegionIntensity };

/** Gom vùng theo mức, mức đậm thắng mức nhạt, giữ thứ tự gặp lần đầu. */
function mergeRegions(entries: readonly RegionHighlight[]): RegionHighlight[] {
  const bySlug = new Map<BodySlug, RegionIntensity>();
  for (const { slug, intensity } of entries) {
    const current = bySlug.get(slug);
    if (current === undefined || intensity < current) bySlug.set(slug, intensity);
  }
  return [...bySlug].map(([slug, intensity]) => ({ slug, intensity }));
}

function regionsForMuscles(
  muscles: readonly Muscle[],
  intensity: RegionIntensity,
): RegionHighlight[] {
  return muscles.flatMap((m) => {
    const slug = REGION_FOR_MUSCLE[m];
    return slug === undefined ? [] : [{ slug, intensity }];
  });
}

/**
 * Vùng cần tô cho một bài ở trang chi tiết (YC-20): cơ chính tô đậm, cơ phụ tô nhạt.
 * Cơ vừa chính vừa phụ thì tô đậm. Bài chỉ có cơ không ánh xạ được (cardio thuần) cho mảng rỗng.
 */
export function exerciseRegions(exercise: {
  readonly primaryMuscles: readonly Muscle[];
  readonly secondaryMuscles: readonly Muscle[];
}): RegionHighlight[] {
  return mergeRegions([
    ...regionsForMuscles(exercise.primaryMuscles, 1),
    ...regionsForMuscles(exercise.secondaryMuscles, 2),
  ]);
}

/** Nhóm con này có ứng với vùng nào trên hình không, xét cả hai mặt. */
function subGroupHasRegion(group: MuscleGroup, subGroup: SubGroup): boolean {
  return BODY_SIDES.some((side) =>
    SLUGS_BY_SIDE[side].some((slug) => {
      const target = regionTarget(slug, side);
      return target !== null && target.group === group && target.subGroup === subGroup;
    }),
  );
}

/**
 * Vùng cần tô trên bản đồ theo bộ lọc đang chọn (YC-19).
 *
 * - Nhóm con ứng với vùng nào thì tô đậm đúng vùng đó. Mặt không có vùng đó thì không tô gì
 *   (ví dụ Vai + Vai sau: chỉ tô ở mặt sau).
 * - Nhóm con KHÔNG ứng với vùng nào trên hình (Ngực trên, Vai giữa, Hông ngoài) thì tô vùng của
 *   nhóm ở mức nhạt, để thu hẹp bộ lọc không làm bản đồ trắng. Chủ dự án chốt 2026-12-10.
 * - Nhóm vốn không có vùng nào (Core, Toàn thân) thì vẫn không tô gì: không vùng nào trên hình
 *   ứng với chúng.
 */
export function filterRegions(
  filters: Pick<ExerciseFilters, 'group' | 'subGroup'>,
  side: BodySide,
): RegionHighlight[] {
  const { group, subGroup } = filters;
  if (group === null) return [];

  const inGroup = SLUGS_BY_SIDE[side].filter((slug) => regionTarget(slug, side)?.group === group);
  if (subGroup === null) return inGroup.map((slug) => ({ slug, intensity: 1 }));

  if (!subGroupHasRegion(group, subGroup)) {
    return inGroup.map((slug) => ({ slug, intensity: 2 }));
  }

  return inGroup
    .filter((slug) => regionTarget(slug, side)?.subGroup === subGroup)
    .map((slug) => ({ slug, intensity: 1 }));
}
