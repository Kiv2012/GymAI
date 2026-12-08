// Nhãn hiển thị en/vi cho các giá trị dạng mã của danh mục bài tập.
// Bản tiếng Việt lấy từ từ điển của bản web FitTrack.
// Chỉ import kiểu: file này nằm trong bundle app và không được kéo `zod` theo.
import type {
  Equipment,
  ExerciseKind,
  Level,
  LocalizedText,
  Mechanic,
  Muscle,
  MuscleGroup,
  SubGroup,
} from './schema';

export const KIND_LABELS: Record<ExerciseKind, LocalizedText> = {
  strength: { en: 'Strength', vi: 'Sức mạnh' },
  cardio: { en: 'Cardio', vi: 'Cardio' },
  mobility: { en: 'Mobility', vi: 'Giãn cơ' },
};

export const MUSCLE_GROUP_LABELS: Record<MuscleGroup, LocalizedText> = {
  Chest: { en: 'Chest', vi: 'Ngực' },
  Back: { en: 'Back', vi: 'Lưng' },
  Shoulders: { en: 'Shoulders', vi: 'Vai' },
  Biceps: { en: 'Biceps', vi: 'Tay trước' },
  Triceps: { en: 'Triceps', vi: 'Tay sau' },
  Forearms: { en: 'Forearms', vi: 'Cẳng tay' },
  Quadriceps: { en: 'Quadriceps', vi: 'Đùi trước' },
  Hamstrings: { en: 'Hamstrings', vi: 'Đùi sau' },
  Glutes: { en: 'Glutes', vi: 'Mông' },
  Calves: { en: 'Calves', vi: 'Bắp chân' },
  Abs: { en: 'Abs', vi: 'Bụng' },
  Core: { en: 'Core', vi: 'Core' },
  'Full Body': { en: 'Full Body', vi: 'Toàn thân' },
};

export const SUB_GROUP_LABELS: Record<SubGroup, LocalizedText> = {
  'Front delts': { en: 'Front delts', vi: 'Vai trước' },
  'Side delts': { en: 'Side delts', vi: 'Vai giữa' },
  'Rear delts': { en: 'Rear delts', vi: 'Vai sau' },
  Lats: { en: 'Lats', vi: 'Xô' },
  'Upper back': { en: 'Upper back', vi: 'Lưng giữa & cầu vai' },
  'Lower back': { en: 'Lower back', vi: 'Lưng dưới' },
  'Upper chest': { en: 'Upper chest', vi: 'Ngực trên' },
  Obliques: { en: 'Obliques', vi: 'Cơ liên sườn' },
  Adductors: { en: 'Adductors', vi: 'Đùi trong' },
  Abductors: { en: 'Abductors', vi: 'Hông ngoài' },
};

export const MUSCLE_LABELS: Record<Muscle, LocalizedText> = {
  abdominals: { en: 'Abdominals', vi: 'Cơ bụng' },
  abductors: { en: 'Abductors', vi: 'Hông ngoài' },
  adductors: { en: 'Adductors', vi: 'Đùi trong' },
  biceps: { en: 'Biceps', vi: 'Tay trước' },
  calves: { en: 'Calves', vi: 'Bắp chân' },
  chest: { en: 'Chest', vi: 'Ngực' },
  forearms: { en: 'Forearms', vi: 'Cẳng tay' },
  glutes: { en: 'Glutes', vi: 'Mông' },
  hamstrings: { en: 'Hamstrings', vi: 'Đùi sau' },
  lats: { en: 'Lats', vi: 'Cơ xô' },
  'lower back': { en: 'Lower back', vi: 'Lưng dưới' },
  'middle back': { en: 'Middle back', vi: 'Lưng giữa' },
  neck: { en: 'Neck', vi: 'Cổ' },
  quadriceps: { en: 'Quadriceps', vi: 'Đùi trước' },
  shoulders: { en: 'Shoulders', vi: 'Vai' },
  traps: { en: 'Traps', vi: 'Cơ cầu vai' },
  triceps: { en: 'Triceps', vi: 'Tay sau' },
  'cardiovascular system': { en: 'Cardiovascular system', vi: 'Hệ tim mạch' },
};

export const EQUIPMENT_LABELS: Record<Equipment, LocalizedText> = {
  Barbell: { en: 'Barbell', vi: 'Thanh đòn' },
  Dumbbells: { en: 'Dumbbells', vi: 'Tạ đơn' },
  Bodyweight: { en: 'Bodyweight', vi: 'Trọng lượng cơ thể' },
  Cable: { en: 'Cable', vi: 'Cáp' },
  Machine: { en: 'Machine', vi: 'Máy' },
  Kettlebell: { en: 'Kettlebell', vi: 'Tạ ấm' },
  Bands: { en: 'Bands', vi: 'Dây kháng lực' },
  'EZ bar': { en: 'EZ bar', vi: 'Thanh EZ' },
  'Medicine ball': { en: 'Medicine ball', vi: 'Bóng tạ' },
  'Exercise ball': { en: 'Exercise ball', vi: 'Bóng tập' },
  'Foam roller': { en: 'Foam roller', vi: 'Con lăn' },
  Other: { en: 'Other', vi: 'Khác' },
  None: { en: 'None', vi: 'Không' },
};

export const LEVEL_LABELS: Record<Level, LocalizedText> = {
  Beginner: { en: 'Beginner', vi: 'Người mới' },
  Intermediate: { en: 'Intermediate', vi: 'Trung bình' },
  Advanced: { en: 'Advanced', vi: 'Nâng cao' },
};

export const MECHANIC_LABELS: Record<Mechanic, LocalizedText> = {
  Compound: { en: 'Compound', vi: 'Đa khớp' },
  Isolation: { en: 'Isolation', vi: 'Đơn khớp' },
};
