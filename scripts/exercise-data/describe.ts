// Mô tả bài tập sinh theo mẫu câu của bản web FitTrack (YC-05, YC-06).
// Câu tiếng Việt có cấu trúc riêng, không phải dịch từng chữ của câu tiếng Anh.
import type { ExerciseKind, Level, LocalizedText } from '../../src/lib/exercise-catalog/schema.ts';
import type { RawExercise, RawMuscle } from './source.ts';

export type DescribeInput = {
  kind: ExerciseKind;
  level: Level;
  mechanic: RawExercise['mechanic'];
  /** Nhãn dụng cụ tiếng Anh (mã chuẩn, hoặc chữ viết tay). */
  equipment: string;
  primaryMuscles: readonly RawMuscle[];
  secondaryMuscles: readonly RawMuscle[];
};

/** Tên cơ trong câu tiếng Việt. */
const MUSCLE_VI: Record<RawMuscle, string> = {
  chest: 'ngực',
  lats: 'cơ xô',
  'middle back': 'lưng giữa',
  'lower back': 'lưng dưới',
  traps: 'cơ cầu vai',
  neck: 'cổ',
  shoulders: 'vai',
  biceps: 'tay trước',
  triceps: 'tay sau',
  forearms: 'cẳng tay',
  quadriceps: 'đùi trước',
  hamstrings: 'đùi sau',
  glutes: 'mông',
  calves: 'bắp chân',
  abdominals: 'cơ bụng',
  adductors: 'đùi trong',
  abductors: 'hông ngoài',
};

const LEVEL_VI: Record<Level, string> = {
  Beginner: 'cơ bản',
  Intermediate: 'trung bình',
  Advanced: 'nâng cao',
};

/** Cụm "với dụng cụ" trong câu tiếng Việt. */
const EQUIPMENT_PHRASE_VI: Record<string, string> = {
  Barbell: ' với thanh đòn',
  Dumbbells: ' với tạ đơn',
  Bodyweight: ' với trọng lượng cơ thể',
  Cable: ' với cáp',
  Machine: ' trên máy',
  Kettlebell: ' với tạ ấm',
  Bands: ' với dây kháng lực',
  'EZ bar': ' với thanh EZ',
  'Medicine ball': ' với bóng tạ',
  'Exercise ball': ' với bóng tập',
  'Foam roller': ' với con lăn',
};

/** Tên cơ ngắn trong câu tiếng Anh. */
function muscleEn(muscle: RawMuscle): string {
  return muscle.replace('abdominals', 'abs').replace('quadriceps', 'quads');
}

export function joinList(items: readonly string[], lang: 'en' | 'vi'): string {
  if (items.length <= 1) return items.join('');
  const and = lang === 'vi' ? ' và ' : ' and ';
  return `${items.slice(0, -1).join(', ')}${and}${items[items.length - 1]}`;
}

function article(word: string): string {
  return /^[aeiou]/i.test(word) ? 'An' : 'A';
}

function describeEn(input: DescribeInput): string {
  const primary = input.primaryMuscles.map(muscleEn);
  const secondary = input.secondaryMuscles
    .map(muscleEn)
    .filter((m) => !primary.includes(m))
    .slice(0, 3);
  const level = input.level.toLowerCase();

  if (input.kind === 'mobility') {
    const also = secondary.length ? `, also reaching the ${joinList(secondary, 'en')}` : '';
    return `${article(level)} ${level} stretch for the ${joinList(primary, 'en')}${also}. Move slowly and breathe into each position.`;
  }
  if (input.kind === 'cardio') {
    // Bản web luôn viết "A" ở mẫu này; giữ nguyên để khớp.
    const emphasis = primary.length ? `, with emphasis on the ${joinList(primary, 'en')}` : '';
    return `A ${level} cardio exercise that trains endurance${emphasis}.`;
  }
  const mechanic = input.mechanic ? `${input.mechanic} ` : '';
  const equipment =
    input.equipment === 'Bodyweight'
      ? 'bodyweight '
      : input.equipment === 'Other' || input.equipment === 'None'
        ? ''
        : `${input.equipment.toLowerCase().replace(/s$/, '')} `;
  const help = secondary.length ? `, with help from the ${joinList(secondary, 'en')}` : '';
  return `${article(level)} ${level} ${mechanic}${equipment}exercise that targets the ${joinList(primary, 'en')}${help}.`;
}

function describeVi(input: DescribeInput): string {
  const primary = joinList(
    input.primaryMuscles.map((m) => MUSCLE_VI[m]),
    'vi',
  );
  const secondary = joinList(
    input.secondaryMuscles
      .filter((m) => !input.primaryMuscles.includes(m))
      .slice(0, 3)
      .map((m) => MUSCLE_VI[m]),
    'vi',
  );
  const level = LEVEL_VI[input.level];

  if (input.kind === 'mobility') {
    const also = secondary ? `, đồng thời tác động đến ${secondary}` : '';
    return `Bài kéo giãn ${primary} mức ${level}${also}. Thực hiện chậm rãi và hít thở sâu ở mỗi tư thế.`;
  }
  if (input.kind === 'cardio') {
    const focus = primary ? `, tập trung vào ${primary}` : '';
    return `Bài cardio mức ${level} giúp rèn luyện sức bền${focus}.`;
  }
  const mechanic =
    input.mechanic === 'compound' ? ' đa khớp' : input.mechanic === 'isolation' ? ' đơn khớp' : '';
  const equipment = EQUIPMENT_PHRASE_VI[input.equipment] ?? '';
  const help = secondary ? ` với sự hỗ trợ của ${secondary}` : '';
  return `Bài tập${mechanic}${equipment} mức ${level}, tác động chính vào ${primary}${help}.`;
}

export function describeExercise(input: DescribeInput): LocalizedText {
  return { en: describeEn(input), vi: describeVi(input) };
}
