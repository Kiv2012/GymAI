// Schema của danh mục bài tập (assets/data/exercises.json).
// Dùng ở hai nơi: script sinh dữ liệu (scripts/exercise-data, chạy bằng Node) và test.
// App chỉ dùng kiểu suy ra từ đây (`import type`), không parse lúc chạy.
// File này chỉ được import `zod`: Node chạy thẳng file .ts nên không hiểu alias `@/`.
import { z } from 'zod';

export const KINDS = ['strength', 'cardio', 'mobility'] as const;

/** `category` gốc của free-exercise-db. */
export const CATEGORIES = [
  'strength',
  'stretching',
  'plyometrics',
  'strongman',
  'powerlifting',
  'cardio',
  'olympic weightlifting',
] as const;

export const MUSCLE_GROUPS = [
  'Chest',
  'Back',
  'Shoulders',
  'Biceps',
  'Triceps',
  'Forearms',
  'Quadriceps',
  'Hamstrings',
  'Glutes',
  'Calves',
  'Abs',
  'Core',
  'Full Body',
] as const;

export const SUB_GROUPS = [
  'Front delts',
  'Side delts',
  'Rear delts',
  'Lats',
  'Upper back',
  'Lower back',
  'Upper chest',
  'Obliques',
  'Adductors',
  'Abductors',
] as const;

/** Cơ theo free-exercise-db, thêm `cardiovascular system` cho hoạt động cardio. */
export const MUSCLES = [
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
  'cardiovascular system',
] as const;

export const EQUIPMENT = [
  'Barbell',
  'Dumbbells',
  'Bodyweight',
  'Cable',
  'Machine',
  'Kettlebell',
  'Bands',
  'EZ bar',
  'Medicine ball',
  'Exercise ball',
  'Foam roller',
  'Other',
  'None',
] as const;

export const LEVELS = ['Beginner', 'Intermediate', 'Advanced'] as const;
export const MECHANICS = ['Compound', 'Isolation'] as const;
export const FORCES = ['push', 'pull', 'static'] as const;

const nonBlank = z.string().trim().min(1);

/** Văn bản song ngữ: cả hai bản đều bắt buộc và không rỗng. */
export const localizedTextSchema = z.strictObject({ en: nonBlank, vi: nonBlank });

export const stepSchema = z.strictObject({
  title: localizedTextSchema.optional(),
  text: localizedTextSchema,
});

export const recommendationSchema = z.strictObject({
  /** Ví dụ "3 × 8–12", "2–3 × 30–60 s". */
  text: localizedTextSchema,
  /** Thời gian nghỉ dạng chữ, ví dụ "90 s". */
  rest: localizedTextSchema,
  /** Rep hoặc thời lượng mặc định khi ghi set, ví dụ "10–12", "45 s". */
  reps: localizedTextSchema,
  restSec: z.int().nonnegative(),
});

// Đường dẫn tương đối nằm trong assets/: không scheme, không bắt đầu bằng "/", không có "..".
const assetPath = z
  .string()
  .regex(/^assets\/(?!.*\.\.)[\w./-]+$/, 'Chỉ nhận đường dẫn tương đối trong assets/');

export const exerciseSchema = z.strictObject({
  id: nonBlank,
  /** Tên tiếng Anh, dùng cho cả hai ngôn ngữ. */
  name: nonBlank,
  /** Tên tiếng Việt, chỉ có ở 10 hoạt động cardio (giống bản web). */
  nameVi: nonBlank.optional(),
  kind: z.enum(KINDS),
  category: z.enum(CATEGORIES),
  groups: z.array(z.enum(MUSCLE_GROUPS)).min(1),
  subGroups: z.array(z.enum(SUB_GROUPS)),
  primaryMuscles: z.array(z.enum(MUSCLES)),
  secondaryMuscles: z.array(z.enum(MUSCLES)),
  /** Mã dụng cụ để lọc. */
  equipment: z.enum(EQUIPMENT),
  /** Nhãn dụng cụ viết tay (chỉ bài viết tay); có thì hiển thị thay cho nhãn của mã. */
  equipmentLabel: localizedTextSchema.optional(),
  level: z.enum(LEVELS),
  mechanic: z.enum(MECHANICS).nullable(),
  force: z.enum(FORCES).nullable(),
  description: localizedTextSchema,
  steps: z.array(stepSchema).min(1),
  mistakes: z.array(localizedTextSchema).min(1),
  safety: localizedTextSchema,
  breathing: localizedTextSchema.optional(),
  recommendation: recommendationSchema,
  /** Ảnh minh hoạ tự vẽ (chưa có). Không bao giờ là ảnh của free-exercise-db. */
  illustration: assetPath.optional(),
});

export const exerciseCatalogSchema = z
  .strictObject({
    schemaVersion: z.literal(1),
    source: z.strictObject({
      name: z.literal('free-exercise-db'),
      url: z.url(),
      license: z.literal('Unlicense'),
      commit: z.string().regex(/^[0-9a-f]{40}$/),
    }),
    exercises: z.array(exerciseSchema),
  })
  .superRefine((catalog, ctx) => {
    const seen = new Set<string>();
    catalog.exercises.forEach((exercise, index) => {
      if (seen.has(exercise.id)) {
        ctx.addIssue({
          code: 'custom',
          path: ['exercises', index, 'id'],
          message: `Trùng id: ${exercise.id}`,
        });
      }
      seen.add(exercise.id);
    });
  });

export type LocalizedText = z.infer<typeof localizedTextSchema>;
export type ExerciseStep = z.infer<typeof stepSchema>;
export type Recommendation = z.infer<typeof recommendationSchema>;
export type Exercise = z.infer<typeof exerciseSchema>;
export type ExerciseCatalog = z.infer<typeof exerciseCatalogSchema>;
export type ExerciseKind = (typeof KINDS)[number];
export type ExerciseCategory = (typeof CATEGORIES)[number];
export type MuscleGroup = (typeof MUSCLE_GROUPS)[number];
export type SubGroup = (typeof SUB_GROUPS)[number];
export type Muscle = (typeof MUSCLES)[number];
export type Equipment = (typeof EQUIPMENT)[number];
export type Level = (typeof LEVELS)[number];
export type Mechanic = (typeof MECHANICS)[number];
export type Force = (typeof FORCES)[number];
