import { EQUIPMENT_LABELS, type Exercise } from '@/lib/exercise-catalog';

/** Tên hiển thị: tên tiếng Việt nếu có (10 hoạt động cardio), không thì tên gốc. */
export function displayName(exercise: Exercise): string {
  return exercise.nameVi ?? exercise.name;
}

/** Dụng cụ hiển thị: nhãn viết tay của bài nếu có, không thì nhãn tiếng Việt của mã dụng cụ. */
export function equipmentText(exercise: Exercise): string {
  return exercise.equipmentLabel?.vi ?? EQUIPMENT_LABELS[exercise.equipment].vi;
}
