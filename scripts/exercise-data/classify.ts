// Phân loại bài tập theo quy tắc của bản web FitTrack (YC-04).
import type {
  Equipment,
  ExerciseCategory,
  ExerciseKind,
  Level,
  Mechanic,
  MuscleGroup,
} from '../../src/lib/exercise-catalog/schema.ts';
import type { RawExercise, RawMuscle } from './source.ts';

/** Phần dữ liệu thô mà các quy tắc phân loại cần. */
export type ClassifyInput = {
  name: string;
  category: ExerciseCategory;
  force: RawExercise['force'];
  mechanic: RawExercise['mechanic'];
  primaryMuscles: readonly RawMuscle[];
  secondaryMuscles: readonly RawMuscle[];
};

/** Cơ → nhóm cơ hiển thị. */
export const MUSCLE_TO_GROUP: Record<RawMuscle, MuscleGroup> = {
  chest: 'Chest',
  lats: 'Back',
  'middle back': 'Back',
  traps: 'Back',
  neck: 'Back',
  'lower back': 'Core',
  shoulders: 'Shoulders',
  biceps: 'Biceps',
  triceps: 'Triceps',
  forearms: 'Forearms',
  quadriceps: 'Quadriceps',
  hamstrings: 'Hamstrings',
  glutes: 'Glutes',
  calves: 'Calves',
  abdominals: 'Abs',
  adductors: 'Quadriceps',
  abductors: 'Glutes',
};

const UPPER_BODY: readonly MuscleGroup[] = ['Chest', 'Back', 'Shoulders', 'Biceps', 'Triceps'];
const LOWER_BODY: readonly MuscleGroup[] = ['Quadriceps', 'Hamstrings', 'Glutes', 'Calves'];
const CORE_NAME = /plank|rollout|hold|dead bug|bird dog|pallof|carry|walk/;

export function kindOf(category: ExerciseCategory): ExerciseKind {
  if (category === 'stretching') return 'mobility';
  if (category === 'cardio') return 'cardio';
  return 'strength';
}

/** Nhóm cơ theo thứ tự: nhóm của cơ chính, Core, Full Body, Back (lưng dưới); rỗng thì Full Body. */
export function groupsOf(input: ClassifyInput): MuscleGroup[] {
  const groups = new Set<MuscleGroup>(input.primaryMuscles.map((m) => MUSCLE_TO_GROUP[m]));
  const name = input.name.toLowerCase();

  if (
    input.primaryMuscles.includes('abdominals') &&
    (input.force === 'static' || CORE_NAME.test(name))
  ) {
    groups.add('Core');
  }

  const involved = new Set(
    [...input.primaryMuscles, ...input.secondaryMuscles].map((m) => MUSCLE_TO_GROUP[m]),
  );
  const hasUpper = UPPER_BODY.some((g) => involved.has(g));
  const hasLower = LOWER_BODY.some((g) => involved.has(g));
  const isFullBodyCategory =
    input.category === 'olympic weightlifting' || input.category === 'strongman';
  if (
    isFullBodyCategory ||
    (input.mechanic === 'compound' && hasUpper && hasLower && involved.size >= 5)
  ) {
    groups.add('Full Body');
  }

  if (input.primaryMuscles.includes('lower back')) groups.add('Back');
  if (groups.size === 0) groups.add('Full Body');
  return [...groups];
}

const EQUIPMENT_BY_RAW: Record<NonNullable<RawExercise['equipment']>, Equipment> = {
  barbell: 'Barbell',
  dumbbell: 'Dumbbells',
  'body only': 'Bodyweight',
  cable: 'Cable',
  machine: 'Machine',
  kettlebells: 'Kettlebell',
  bands: 'Bands',
  'medicine ball': 'Medicine ball',
  'exercise ball': 'Exercise ball',
  'foam roll': 'Foam roller',
  'e-z curl bar': 'EZ bar',
  other: 'Other',
};

export function equipmentOf(raw: RawExercise['equipment']): Equipment {
  return raw === null ? 'None' : EQUIPMENT_BY_RAW[raw];
}

const LEVEL_BY_RAW: Record<RawExercise['level'], Level> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  expert: 'Advanced',
};

export function levelOf(raw: RawExercise['level']): Level {
  return LEVEL_BY_RAW[raw];
}

export function mechanicOf(raw: RawExercise['mechanic']): Mechanic | null {
  if (raw === 'compound') return 'Compound';
  if (raw === 'isolation') return 'Isolation';
  return null;
}
