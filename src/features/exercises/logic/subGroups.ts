import type { Exercise } from '@/lib/exercise-catalog';
import type { MuscleGroup, SubGroup } from '@/lib/exercise-catalog/schema';

/**
 * Nhóm cơ con của từng nhóm, cố định theo giải phẫu (YC-13).
 * Không suy từ dữ liệu: một bài thuộc nhiều nhóm sẽ sinh cặp vô lý, ví dụ Tay sau có "Vai trước".
 */
export const SUB_GROUPS_BY_GROUP: Partial<Record<MuscleGroup, readonly SubGroup[]>> = {
  Chest: ['Upper chest'],
  Back: ['Lats', 'Upper back', 'Lower back'],
  Shoulders: ['Front delts', 'Side delts', 'Rear delts'],
  Abs: ['Obliques'],
  Core: ['Obliques', 'Lower back'],
  Quadriceps: ['Adductors'],
  Glutes: ['Abductors'],
};

/** Các nhóm con của `group` còn ít nhất một bài (thuộc nhóm đó) trong `exercises`, theo thứ tự của bảng. */
export function subGroupsFor(group: MuscleGroup, exercises: readonly Exercise[]): SubGroup[] {
  const inGroup = exercises.filter((e) => e.groups.includes(group));
  return (SUB_GROUPS_BY_GROUP[group] ?? []).filter((sub) =>
    inGroup.some((e) => e.subGroups.includes(sub)),
  );
}
