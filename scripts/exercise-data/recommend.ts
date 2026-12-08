// Gợi ý set/rep/nghỉ theo quy tắc của bản web FitTrack (YC-05).
import type {
  ExerciseCategory,
  ExerciseKind,
  Recommendation,
} from '../../src/lib/exercise-catalog/schema.ts';
import type { RawExercise } from './source.ts';

export type RecommendInput = {
  kind: ExerciseKind;
  category: ExerciseCategory;
  force: RawExercise['force'];
  mechanic: RawExercise['mechanic'];
};

/** Gợi ý dạng tiếng Anh, giống cấu trúc bài viết tay. */
export type RecommendationEn = {
  recommended: string;
  rest: string;
  restSec: number;
  reps: string;
};

const HEAVY_CATEGORIES: readonly ExerciseCategory[] = [
  'powerlifting',
  'olympic weightlifting',
  'strongman',
];

function baseRecommendation(input: RecommendInput): RecommendationEn {
  if (input.kind === 'mobility') {
    return { recommended: '2–3 × 30–60 s', rest: '30 s', restSec: 30, reps: '45 s' };
  }
  if (input.kind === 'cardio') {
    return { recommended: '10–30 min', rest: '—', restSec: 60, reps: '10 min' };
  }
  if (HEAVY_CATEGORIES.includes(input.category)) {
    return { recommended: '5 × 3–5', rest: '3 min', restSec: 180, reps: '3–5' };
  }
  if (input.category === 'plyometrics') {
    return { recommended: '4 × 5–8', rest: '90 s', restSec: 90, reps: '6' };
  }
  if (input.force === 'static') {
    return { recommended: '3 × 30–60 s', rest: '60 s', restSec: 60, reps: '30 s' };
  }
  if (input.mechanic === 'compound') {
    return { recommended: '4 × 6–10', rest: '2–3 min', restSec: 150, reps: '8–10' };
  }
  return { recommended: '3 × 10–15', rest: '60–90 s', restSec: 75, reps: '10–12' };
}

/** Đổi đơn vị trong chuỗi gợi ý sang tiếng Việt (giống hàm `Sa` của bản web). */
export function localizeUnits(text: string): string {
  return text
    .replace(/(\d) s\b/g, '$1 giây')
    .replace(/(\d) min\b/g, '$1 phút')
    .replace(/ \/ side\b/g, ' / bên')
    .replace(/ \/ leg\b/g, ' / chân')
    .replace(/ switches\b/g, ' lần đổi');
}

/** Gợi ý theo quy tắc; trường nào bài viết tay có thì dùng giá trị viết tay. */
export function recommendationOf(
  input: RecommendInput,
  override: Partial<RecommendationEn> = {},
): Recommendation {
  const base = baseRecommendation(input);
  const recommended = override.recommended ?? base.recommended;
  const rest = override.rest ?? base.rest;
  const reps = override.reps ?? base.reps;
  return {
    text: { en: recommended, vi: localizeUnits(recommended) },
    rest: { en: rest, vi: localizeUnits(rest) },
    reps: { en: reps, vi: localizeUnits(reps) },
    restSec: override.restSec ?? base.restSec,
  };
}
