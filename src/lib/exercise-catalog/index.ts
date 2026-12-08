// API đọc danh mục bài tập trong app (YC-09). Dữ liệu tĩnh đóng gói cùng app, không gọi mạng.
// Đường dẫn tương đối: alias @/assets chỉ khai trong tsconfig, Jest chưa ánh xạ.
import catalogData from '../../../assets/data/exercises.json';

import type { Exercise, ExerciseCatalog } from './schema';

export type { Exercise, ExerciseCatalog, LocalizedText } from './schema';
export * from './labels';

// Ép kiểu thay vì parse bằng zod: file là tài sản tĩnh, đã kiểm schema lúc sinh (generate.ts) và bằng
// test (asset.test.ts, asset-sync.test.ts). Parse lúc chạy sẽ kéo zod vào bundle và làm chậm khởi động.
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
