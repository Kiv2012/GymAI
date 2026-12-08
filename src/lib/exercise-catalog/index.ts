// API đọc danh mục bài tập trong app (YC-09). Dữ liệu tĩnh đóng gói cùng app, không gọi mạng.
// Chỉ import kiểu từ schema: file dữ liệu đã được kiểm lúc sinh và bằng test, app không cần `zod`.
import catalogData from '../../../assets/data/exercises.json';
import type { Exercise, ExerciseCatalog } from './schema';

export type { Exercise, ExerciseCatalog, LocalizedText } from './schema';
export * from './labels';

const catalog = catalogData as unknown as ExerciseCatalog;
let byId: ReadonlyMap<string, Exercise> | undefined;

/** Toàn bộ danh mục, sắp theo tên. */
export function getExercises(): readonly Exercise[] {
  return catalog.exercises;
}

/** Bài có id tương ứng, hoặc `undefined` nếu không có. */
export function getExerciseById(id: string): Exercise | undefined {
  byId ??= new Map(catalog.exercises.map((e) => [e.id, e]));
  return byId.get(id);
}
