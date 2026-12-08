// Lỗi thường gặp, an toàn, cách thở theo quy tắc của bản web FitTrack (YC-05, YC-06).
// Bản tiếng Việt lấy từ từ điển của bản web.
import type {
  ExerciseCategory,
  ExerciseKind,
  LocalizedText,
  MuscleGroup,
} from '../../src/lib/exercise-catalog/schema.ts';
import type { RawExercise } from './source.ts';

export type GuidanceInput = {
  /** Tên gốc trong free-exercise-db (bản web dùng tên gốc cho quy tắc này). */
  name: string;
  kind: ExerciseKind;
  category: ExerciseCategory;
  force: RawExercise['force'];
  mechanic: RawExercise['mechanic'];
  /** Dụng cụ gốc của free-exercise-db. */
  equipment: RawExercise['equipment'];
  groups: readonly MuscleGroup[];
};

const t = (en: string, vi: string): LocalizedText => ({ en, vi });

const MISTAKES = {
  mobility: [
    t('Bouncing into the stretch', 'Nhún nảy khi kéo giãn'),
    t('Forcing past mild tension into pain', 'Cố giãn quá mức căng nhẹ đến mức đau'),
    t('Holding your breath', 'Nín thở'),
  ],
  cardio: [
    t('Starting too fast and fading early', 'Bắt đầu quá nhanh rồi đuối sức sớm'),
    t('Skipping the warm-up', 'Bỏ qua khởi động'),
    t('Poor posture as you tire', 'Sai tư thế khi bắt đầu mệt'),
  ],
  static: [
    t('Letting the hips sag or pike', 'Để hông võng xuống hoặc đẩy quá cao'),
    t('Holding the breath', 'Nín thở'),
    t('Losing a neutral neck position', 'Không giữ cổ ở vị trí trung tính'),
  ],
  hinge: [
    t('Rounding the back', 'Cong lưng'),
    t('Letting the load drift away from the body', 'Để tạ trôi xa khỏi cơ thể'),
    t('Hyperextending at the top', 'Ưỡn quá mức ở trên cùng'),
  ],
  plyometrics: [
    t('Landing with stiff, locked knees', 'Tiếp đất với gối cứng, khoá thẳng'),
    t('Knees caving in on landing', 'Gối chụm vào trong khi tiếp đất'),
    t('Rushing reps without full reset', 'Làm vội các rep mà không về lại tư thế chuẩn'),
  ],
  lowerBody: [
    t('Knees caving inward', 'Gối chụm vào trong'),
    t('Heels lifting off the floor', 'Gót chân nhấc khỏi sàn'),
    t('Rounding the lower back', 'Cong lưng dưới'),
  ],
  isolation: [
    t('Swinging the weight with momentum', 'Vung tạ lấy đà'),
    t(
      'Going too heavy to control the full range',
      'Dùng tạ quá nặng nên không kiểm soát được toàn bộ biên độ',
    ),
    t('Rushing the lowering phase', 'Hạ tạ quá vội'),
  ],
  pull: [
    t('Using body swing or momentum', 'Đung đưa người hoặc lấy đà'),
    t('Shrugging the shoulders toward the ears', 'Nhún vai lên sát tai'),
    t('Not controlling the lowering phase', 'Không kiểm soát pha hạ tạ'),
  ],
  push: [
    t('Flaring the elbows excessively', 'Mở khuỷu tay quá rộng'),
    t('Bouncing out of the bottom position', 'Nảy người ở điểm thấp nhất'),
    t('Cutting the range of motion short', 'Rút ngắn biên độ chuyển động'),
  ],
  other: [
    t('Using momentum instead of control', 'Lấy đà thay vì kiểm soát chuyển động'),
    t('Cutting the range of motion short', 'Rút ngắn biên độ chuyển động'),
    t('Losing a neutral spine', 'Không giữ được cột sống trung tính'),
  ],
} satisfies Record<string, LocalizedText[]>;

const HINGE_NAME = /deadlift|good morning|hinge|swing/;
const LOWER_BODY: readonly MuscleGroup[] = ['Quadriceps', 'Hamstrings', 'Glutes', 'Calves'];

/** Ba lỗi thường gặp, chọn theo nhánh quy tắc đầu tiên khớp. */
export function mistakesOf(input: GuidanceInput): LocalizedText[] {
  const name = input.name.toLowerCase();
  if (input.kind === 'mobility') return MISTAKES.mobility;
  if (input.kind === 'cardio') return MISTAKES.cardio;
  if (input.force === 'static') return MISTAKES.static;
  if (
    HINGE_NAME.test(name) ||
    (input.groups.includes('Hamstrings') && input.force === 'pull' && input.mechanic === 'compound')
  ) {
    return MISTAKES.hinge;
  }
  if (input.category === 'plyometrics') return MISTAKES.plyometrics;
  if (input.groups.some((g) => LOWER_BODY.includes(g)) && input.mechanic === 'compound') {
    return MISTAKES.lowerBody;
  }
  if (input.mechanic === 'isolation') return MISTAKES.isolation;
  if (input.force === 'pull') return MISTAKES.pull;
  if (input.force === 'push') return MISTAKES.push;
  return MISTAKES.other;
}

const MACHINE_SAFETY = t(
  'Adjust seat and pads so your joints line up with the machine’s pivot before loading the weight.',
  'Chỉnh ghế và đệm để khớp của bạn thẳng hàng với trục xoay của máy trước khi chọn mức tạ.',
);

export function safetyOf(input: GuidanceInput): LocalizedText {
  if (input.kind === 'mobility') {
    return t(
      'Stretch to mild tension, never pain. Avoid stretching an injured area without professional guidance.',
      'Chỉ giãn đến mức căng nhẹ, không bao giờ đến mức đau. Tránh kéo giãn vùng đang chấn thương khi chưa có hướng dẫn chuyên môn.',
    );
  }
  if (input.kind === 'cardio') {
    return t(
      'Warm up for 5 minutes, stay hydrated and stop if you feel dizzy or chest pain.',
      'Khởi động 5 phút, uống đủ nước và dừng lại nếu thấy chóng mặt hoặc đau ngực.',
    );
  }
  switch (input.equipment) {
    case 'barbell':
      return t(
        'Use collars, set safety arms or use a spotter for heavy sets, and warm up with lighter sets first.',
        'Dùng khoá tạ, đặt thanh chắn an toàn hoặc nhờ người hỗ trợ khi tập set nặng, và khởi động bằng vài set nhẹ trước.',
      );
    case 'dumbbell':
      return t(
        'Control the dumbbells through the whole range and set them down deliberately — never drop them from overhead.',
        'Kiểm soát tạ đơn trong toàn bộ biên độ và đặt tạ xuống cẩn thận — không bao giờ thả tạ từ trên cao.',
      );
    case 'machine':
    case 'cable':
      return MACHINE_SAFETY;
    case 'kettlebells':
      return t(
        'Keep a firm grip and a clear space around you; master the movement with a light bell first.',
        'Nắm chắc tạ và giữ khoảng trống xung quanh; hãy thành thạo động tác với tạ ấm nhẹ trước.',
      );
    case 'body only':
      return t(
        'Progress gradually and stop if you feel sharp joint pain.',
        'Tăng độ khó từ từ và dừng lại nếu thấy đau nhói ở khớp.',
      );
    default:
      return t(
        'Warm up first and use a load you can control with good form.',
        'Khởi động trước và dùng mức tạ bạn kiểm soát được với kỹ thuật đúng.',
      );
  }
}

/** Cách thở mặc định: có cho strength và mobility, không có cho cardio. */
export function breathingOf(kind: ExerciseKind): LocalizedText | undefined {
  if (kind === 'mobility') {
    return t(
      'Breathe slowly and relax a little deeper into the position on each exhale.',
      'Thở chậm và thả lỏng sâu hơn vào tư thế sau mỗi lần thở ra.',
    );
  }
  if (kind === 'strength') {
    return t(
      'Brace before each rep. Exhale through the hardest part of the lift, inhale on the easier phase.',
      'Siết cơ bụng trước mỗi rep. Thở ra ở giai đoạn nặng nhất của động tác, hít vào ở giai đoạn nhẹ hơn.',
    );
  }
  return undefined;
}
