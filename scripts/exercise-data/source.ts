// Nguồn thô: free-exercise-db, ghim commit, kiểm SHA-256 (YC-01).
// Chỉ dùng phần JSON (Unlicense). Không dùng ảnh: xem docs/bai-hoc/2026-12-08-kiem-ban-quyen-anh-truoc-khi-dung.md.
import { createHash } from 'node:crypto';

import { z } from 'zod';

import { CATEGORIES, FORCES } from '../../src/lib/exercise-catalog/schema.ts';

const COMMIT = 'f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5';

export const SOURCE = {
  name: 'free-exercise-db',
  url: 'https://github.com/yuhonas/free-exercise-db',
  license: 'Unlicense',
  commit: COMMIT,
  rawUrl: `https://raw.githubusercontent.com/yuhonas/free-exercise-db/${COMMIT}/dist/exercises.json`,
  sha256: '5bb747e3fc658f095a60dcbf6d53c96627acdcc6ffb6fffde86f7e26995d40bf',
} as const;

export const RAW_MUSCLES = [
  'abdominals',
  'abductors',
  'adductors',
  'biceps',
  'calves',
  'chest',
  'forearms',
  'glutes',
  'hamstrings',
  'lats',
  'lower back',
  'middle back',
  'neck',
  'quadriceps',
  'shoulders',
  'traps',
  'triceps',
] as const;

export const RAW_EQUIPMENT = [
  'barbell',
  'dumbbell',
  'body only',
  'cable',
  'machine',
  'kettlebells',
  'bands',
  'medicine ball',
  'exercise ball',
  'foam roll',
  'e-z curl bar',
  'other',
] as const;

export const RAW_LEVELS = ['beginner', 'intermediate', 'expert'] as const;

const rawExerciseSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  force: z.enum(FORCES).nullable(),
  level: z.enum(RAW_LEVELS),
  mechanic: z.enum(['compound', 'isolation']).nullable(),
  equipment: z.enum(RAW_EQUIPMENT).nullable(),
  primaryMuscles: z.array(z.enum(RAW_MUSCLES)),
  secondaryMuscles: z.array(z.enum(RAW_MUSCLES)),
  instructions: z.array(z.string()),
  category: z.enum(CATEGORIES),
  // Có trong nguồn nhưng bị bỏ khi làm giàu: không dùng ảnh free-exercise-db.
  images: z.array(z.string()),
});

export type RawExercise = z.infer<typeof rawExerciseSchema>;
export type RawMuscle = (typeof RAW_MUSCLES)[number];

/** Kiểm cấu trúc dữ liệu thô; lỗi thì báo id bài và trường. */
export function parseRawExercises(data: unknown): RawExercise[] {
  if (!Array.isArray(data)) {
    throw new Error('Dữ liệu thô phải là một mảng bài tập.');
  }
  return data.map((item: unknown, index) => {
    const result = rawExerciseSchema.safeParse(item);
    if (!result.success) {
      const id =
        typeof item === 'object' && item !== null && 'id' in item ? String(item.id) : `#${index}`;
      const fields = result.error.issues.map((i) => i.path.join('.')).join(', ');
      throw new Error(`Bài thô ${id} sai cấu trúc ở: ${fields}`);
    }
    return result.data;
  });
}

type FetchLike = (url: string) => Promise<{ ok: boolean; status: number; text(): Promise<string> }>;

/** Tải nguồn ghim, kiểm SHA-256 trước khi parse. */
export async function fetchRawExercises({
  fetch,
  expectedSha256 = SOURCE.sha256,
}: {
  fetch: FetchLike;
  expectedSha256?: string;
}): Promise<RawExercise[]> {
  const response = await fetch(SOURCE.rawUrl);
  if (!response.ok) {
    throw new Error(`Tải nguồn thất bại: HTTP ${response.status} (${SOURCE.rawUrl})`);
  }
  const text = await response.text();
  const actual = createHash('sha256').update(text).digest('hex');
  if (actual !== expectedSha256) {
    throw new Error(`SHA-256 không khớp: mong đợi ${expectedSha256}, nhận ${actual}`);
  }
  return parseRawExercises(JSON.parse(text));
}
