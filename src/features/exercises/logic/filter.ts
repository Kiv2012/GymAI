// Bộ lọc thư viện bài tập (YC-13): các bộ lọc kết hợp theo AND, giá trị trong một bộ lọc chọn nhiều theo OR.
import type { Exercise } from '@/lib/exercise-catalog';
import type {
  Equipment,
  ExerciseKind,
  Level,
  MuscleGroup,
  SubGroup,
} from '@/lib/exercise-catalog/schema';

import { matchesWords, queryWords, type SearchIndex } from './search';

export type ExerciseFilters = {
  query: string;
  kind: ExerciseKind | null;
  group: MuscleGroup | null;
  subGroup: SubGroup | null;
  equipment: readonly Equipment[];
  levels: readonly Level[];
  compoundOnly: boolean;
};

export const EMPTY_FILTERS: ExerciseFilters = {
  query: '',
  kind: null,
  group: null,
  subGroup: null,
  equipment: [],
  levels: [],
  compoundOnly: false,
};

export function filterExercises(
  exercises: readonly Exercise[],
  index: SearchIndex,
  f: ExerciseFilters,
): readonly Exercise[] {
  const words = queryWords(f.query);
  return exercises.filter(
    (e) =>
      (f.kind === null || e.kind === f.kind) &&
      (f.group === null || e.groups.includes(f.group)) &&
      (f.subGroup === null || e.subGroups.includes(f.subGroup)) &&
      (f.equipment.length === 0 || f.equipment.includes(e.equipment)) &&
      (f.levels.length === 0 || f.levels.includes(e.level)) &&
      (!f.compoundOnly || e.mechanic === 'Compound') &&
      (words.length === 0 || matchesWords(index, e.id, words)),
  );
}

/** Có bộ lọc nào đang bật không (để hiện nút "Xoá lọc"). */
export function hasActiveFilters(f: ExerciseFilters): boolean {
  return (
    f.query.trim() !== '' ||
    f.kind !== null ||
    f.group !== null ||
    f.subGroup !== null ||
    f.equipment.length > 0 ||
    f.levels.length > 0 ||
    f.compoundOnly
  );
}
