// SINH TỰ ĐỘNG từ bundle web FitTrack (bảng bài viết tay `Sh` và bản tiếng Việt `b6`).
// Nội dung thuộc chủ dự án. Sửa nội dung trực tiếp ở đây; không còn sinh lại từ bundle.
// 46 mục: 41 bài của FitTrack (29 bài có nội dung hướng dẫn viết tay, 12 bài chỉ ghi đè tên hoặc gợi ý)
// và 5 bài chỉ có bước viết bổ sung.
// Bước viết bổ sung cho 5 bài mà nguồn không có bước nào (Iron_Cross, One-Arm_Kettlebell_Swings,
// Push_Press, Side_Bridge, Side_Jackknife; One-Arm_Kettlebell_Swings thuộc 41 bài FitTrack) và cho
// Leverage_Deadlift, mà nguồn thiếu bước kéo tạ lên; các mục này ghi chú "viết bổ sung".
import type {
  ExerciseStep,
  LocalizedText,
  MuscleGroup,
} from '../../src/lib/exercise-catalog/schema.ts';
import type { RecommendationEn } from './recommend.ts';

/** Phần ghi đè của một bài viết tay; trường nào có thì thay cho kết quả sinh theo quy tắc. */
export type CuratedOverride = {
  name?: string;
  groups?: MuscleGroup[];
  equipmentLabel?: LocalizedText;
  description?: LocalizedText;
  steps?: ExerciseStep[];
  mistakes?: LocalizedText[];
  safety?: LocalizedText;
  breathing?: LocalizedText;
  recommendation?: Partial<RecommendationEn>;
};

export const CURATED: Record<string, CuratedOverride> = {
  Band_Pull_Apart: {
    name: 'Band Pull-Apart',
    recommendation: {
      recommended: '3 × 15–20',
      reps: '15',
    },
  },
  'Barbell_Bench_Press_-_Medium_Grip': {
    name: 'Barbell Bench Press',
    equipmentLabel: {
      en: 'Barbell, bench',
      vi: 'Thanh đòn, ghế',
    },
    description: {
      en: 'The foundational horizontal push for chest strength and size, with strong front-delt and triceps involvement.',
      vi: 'Bài đẩy ngang nền tảng giúp tăng sức mạnh và kích thước cơ ngực, đồng thời huy động mạnh vai trước và tay sau.',
    },
    steps: [
      {
        title: {
          en: 'Set up',
          vi: 'Chuẩn bị',
        },
        text: {
          en: 'Lie with eyes under the bar, feet flat, shoulder blades pulled back and down.',
          vi: 'Nằm sao cho mắt ở ngay dưới thanh đòn, bàn chân đặt phẳng, kéo bả vai ra sau và xuống dưới.',
        },
      },
      {
        title: {
          en: 'Grip & unrack',
          vi: 'Cầm & nhấc tạ',
        },
        text: {
          en: 'Grip slightly wider than shoulders, unrack and hold over the shoulder line.',
          vi: 'Nắm thanh đòn rộng hơn vai một chút, nhấc khỏi giá và giữ thẳng phía trên đường vai.',
        },
      },
      {
        title: {
          en: 'Lower',
          vi: 'Hạ xuống',
        },
        text: {
          en: 'Bring the bar to mid-chest in 2–3 s, elbows about 45° from the torso.',
          vi: 'Hạ thanh đòn xuống giữa ngực trong 2–3 giây, khuỷu tay mở khoảng 45° so với thân người.',
        },
      },
      {
        title: {
          en: 'Press',
          vi: 'Đẩy lên',
        },
        text: {
          en: 'Drive through your feet and press up and slightly back to lockout.',
          vi: 'Đạp chân xuống sàn, đẩy tạ lên và hơi lùi về sau cho đến khi khoá khớp.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Bouncing the bar off the chest',
        vi: 'Nảy thanh đòn khỏi ngực',
      },
      {
        en: 'Elbows flared to 90°',
        vi: 'Mở khuỷu tay ra 90°',
      },
      {
        en: 'Hips lifting off the bench',
        vi: 'Nhấc hông khỏi ghế',
      },
    ],
    safety: {
      en: 'Use a spotter or safety arms for heavy sets. Keep wrists stacked over elbows.',
      vi: 'Nhờ người hỗ trợ hoặc dùng thanh chắn an toàn khi tập set nặng. Giữ cổ tay thẳng hàng phía trên khuỷu tay.',
    },
    breathing: {
      en: 'Inhale and brace before lowering. Exhale through the sticking point as you press.',
      vi: 'Hít vào và siết cơ bụng trước khi hạ tạ. Thở ra khi vượt qua điểm khó nhất lúc đẩy lên.',
    },
    recommendation: {
      recommended: '4 × 6–10',
      rest: '2–3 min',
      restSec: 150,
      reps: '6–8',
    },
  },
  Barbell_Deadlift: {
    name: 'Deadlift',
    groups: ['Back', 'Hamstrings', 'Glutes', 'Core', 'Full Body'],
    equipmentLabel: {
      en: 'Barbell',
      vi: 'Thanh đòn',
    },
    description: {
      en: 'The king of hinge movements: lifts a loaded bar from the floor, building the whole posterior chain and grip.',
      vi: 'Vua của các bài gập hông: nhấc thanh đòn có tạ từ sàn lên, phát triển toàn bộ chuỗi cơ phía sau và sức nắm.',
    },
    steps: [
      {
        title: {
          en: 'Stance',
          vi: 'Tư thế đứng',
        },
        text: {
          en: 'Mid-foot under the bar, feet hip-width, shins about 2–3 cm from the bar.',
          vi: 'Giữa bàn chân nằm dưới thanh đòn, hai chân rộng bằng hông, ống chân cách thanh đòn khoảng 2–3 cm.',
        },
      },
      {
        title: {
          en: 'Grip & set',
          vi: 'Cầm & vào thế',
        },
        text: {
          en: 'Hinge down, grip just outside the legs, push hips back until shins touch the bar, chest up.',
          vi: 'Gập hông xuống, nắm thanh đòn ngay ngoài hai chân, đẩy hông ra sau đến khi ống chân chạm thanh đòn, ưỡn ngực.',
        },
      },
      {
        title: {
          en: 'Brace & pull',
          vi: 'Siết & kéo',
        },
        text: {
          en: 'Take the slack out of the bar, brace, then push the floor away keeping the bar against your legs.',
          vi: 'Kéo căng thanh đòn, siết cơ bụng, rồi đạp mạnh xuống sàn và giữ thanh đòn sát chân.',
        },
      },
      {
        title: {
          en: 'Lock out & return',
          vi: 'Khoá khớp & hạ tạ',
        },
        text: {
          en: 'Stand tall with hips and knees locked, then hinge back down with control.',
          vi: 'Đứng thẳng với hông và gối khoá khớp, rồi gập hông hạ tạ xuống có kiểm soát.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Rounding the lower back',
        vi: 'Cong lưng dưới',
      },
      {
        en: 'Bar drifting away from the legs',
        vi: 'Thanh đòn trôi xa khỏi chân',
      },
      {
        en: 'Hyperextending at lockout',
        vi: 'Ưỡn quá mức khi khoá khớp',
      },
    ],
    safety: {
      en: 'Reset each rep from a dead stop when heavy. Stop the set when your back position breaks down.',
      vi: 'Khi tập nặng, đặt tạ xuống dừng hẳn rồi mới bắt đầu rep tiếp theo. Dừng set khi không còn giữ được tư thế lưng.',
    },
    breathing: {
      en: 'Breathe in and brace before each rep; exhale at the top.',
      vi: 'Hít vào và siết cơ bụng trước mỗi rep; thở ra ở trên cùng.',
    },
    recommendation: {
      recommended: '3 × 3–6',
      rest: '3 min',
      restSec: 180,
      reps: '5',
    },
  },
  Barbell_Full_Squat: {
    name: 'Back Squat',
    equipmentLabel: {
      en: 'Barbell, rack',
      vi: 'Thanh đòn, khung',
    },
    description: {
      en: 'A barbell squat to full depth that builds the quads, glutes and overall lower-body strength.',
      vi: 'Bài squat thanh đòn xuống sâu hết mức, phát triển đùi trước, mông và sức mạnh toàn bộ thân dưới.',
    },
    steps: [
      {
        title: {
          en: 'Unrack',
          vi: 'Nhấc tạ',
        },
        text: {
          en: 'Bar on the upper traps, hands just outside the shoulders, step back into a shoulder-width stance.',
          vi: 'Đặt thanh đòn trên cơ cầu vai, tay nắm ngay ngoài vai, lùi ra và đứng rộng bằng vai.',
        },
      },
      {
        title: {
          en: 'Brace',
          vi: 'Siết core',
        },
        text: {
          en: 'Take a big breath into your belly and brace the core.',
          vi: 'Hít một hơi sâu xuống bụng và siết chặt core.',
        },
      },
      {
        title: {
          en: 'Descend',
          vi: 'Hạ xuống',
        },
        text: {
          en: 'Sit down between your heels, knees tracking over the toes, to at least parallel.',
          vi: 'Ngồi xuống giữa hai gót chân, gối hướng theo mũi chân, ít nhất đến khi đùi song song với sàn.',
        },
      },
      {
        title: {
          en: 'Drive up',
          vi: 'Đứng lên',
        },
        text: {
          en: 'Push the floor away, keeping chest up, and stand to full lockout.',
          vi: 'Đạp mạnh xuống sàn, giữ ngực mở và đứng lên đến khi khoá khớp hoàn toàn.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Knees caving inward',
        vi: 'Gối chụm vào trong',
      },
      {
        en: 'Heels lifting off the floor',
        vi: 'Gót chân nhấc khỏi sàn',
      },
      {
        en: 'Chest collapsing forward out of the hole',
        vi: 'Ngực đổ về trước khi đứng lên từ đáy',
      },
    ],
    safety: {
      en: 'Squat inside a rack with safety bars set just below your bottom position.',
      vi: 'Tập squat trong khung với thanh chắn an toàn đặt ngay dưới vị trí thấp nhất của bạn.',
    },
    breathing: {
      en: 'Breathe and brace at the top; hold through the descent; exhale near lockout.',
      vi: 'Hít vào và siết cơ bụng ở trên; giữ hơi khi hạ xuống; thở ra gần lúc khoá khớp.',
    },
    recommendation: {
      recommended: '4 × 5–8',
      rest: '2–3 min',
      restSec: 180,
      reps: '6–8',
    },
  },
  Barbell_Hip_Thrust: {
    name: 'Barbell Hip Thrust',
    equipmentLabel: {
      en: 'Barbell, bench',
      vi: 'Thanh đòn, ghế',
    },
    description: {
      en: 'The most direct way to load the glutes at full hip extension.',
      vi: 'Cách trực tiếp nhất để tập cơ mông với tạ ở tư thế duỗi hông hoàn toàn.',
    },
    steps: [
      {
        title: {
          en: 'Set up',
          vi: 'Chuẩn bị',
        },
        text: {
          en: 'Upper back on a bench, bar padded over the hips, feet flat.',
          vi: 'Tựa lưng trên vào ghế, đặt thanh đòn có đệm ngang hông, bàn chân đặt phẳng.',
        },
      },
      {
        title: {
          en: 'Thrust',
          vi: 'Đẩy hông',
        },
        text: {
          en: 'Drive the hips up until your torso is parallel to the floor.',
          vi: 'Đẩy hông lên đến khi thân người song song với sàn.',
        },
      },
      {
        title: {
          en: 'Squeeze',
          vi: 'Siết',
        },
        text: {
          en: 'Squeeze the glutes hard at the top, chin tucked.',
          vi: 'Siết mông thật mạnh ở trên cùng, hơi thu cằm.',
        },
      },
      {
        title: {
          en: 'Lower',
          vi: 'Hạ xuống',
        },
        text: {
          en: 'Lower the hips with control.',
          vi: 'Hạ hông có kiểm soát.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Over-arching the lower back at the top',
        vi: 'Ưỡn lưng dưới quá mức ở trên cùng',
      },
      {
        en: 'Feet too far away',
        vi: 'Đặt chân quá xa',
      },
      {
        en: 'Pushing through the toes',
        vi: 'Đẩy bằng mũi chân',
      },
    ],
    safety: {
      en: 'Use a bar pad and keep the ribs down.',
      vi: 'Dùng đệm thanh đòn và giữ xương sườn không bung ra.',
    },
    recommendation: {
      recommended: '3 × 8–12',
      rest: '2 min',
      restSec: 120,
      reps: '8–10',
    },
  },
  Barbell_Squat: {
    name: 'Barbell Squat',
  },
  Bench_Dips: {
    name: 'Bench Dip',
  },
  Bent_Over_Barbell_Row: {
    name: 'Barbell Row',
    equipmentLabel: {
      en: 'Barbell',
      vi: 'Thanh đòn',
    },
    description: {
      en: 'A heavy horizontal pull for a thick upper back, lats and rear delts.',
      vi: 'Bài kéo ngang với tạ nặng giúp lưng trên dày hơn, phát triển cơ xô và vai sau.',
    },
    steps: [
      {
        title: {
          en: 'Hinge',
          vi: 'Gập hông',
        },
        text: {
          en: 'Hold the bar, hinge to ~45° with a flat back and soft knees.',
          vi: 'Cầm thanh đòn, gập người khoảng 45°, lưng thẳng, gối hơi chùng.',
        },
      },
      {
        title: {
          en: 'Row',
          vi: 'Kéo',
        },
        text: {
          en: 'Pull the bar to the lower ribs, driving the elbows back.',
          vi: 'Kéo thanh đòn về phía xương sườn dưới, đưa khuỷu tay ra sau.',
        },
      },
      {
        title: {
          en: 'Squeeze',
          vi: 'Siết',
        },
        text: {
          en: 'Pause briefly and squeeze the shoulder blades together.',
          vi: 'Dừng một chút và siết hai bả vai lại với nhau.',
        },
      },
      {
        title: {
          en: 'Lower',
          vi: 'Hạ xuống',
        },
        text: {
          en: 'Lower with control to full arm extension.',
          vi: 'Hạ có kiểm soát đến khi duỗi thẳng tay.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Standing up as the weight gets heavy',
        vi: 'Đứng thẳng dần lên khi tạ nặng',
      },
      {
        en: 'Jerking the bar with the lower back',
        vi: 'Giật thanh đòn bằng lưng dưới',
      },
      {
        en: 'Rowing to the chest instead of the ribs',
        vi: 'Kéo về ngực thay vì về xương sườn',
      },
    ],
    safety: {
      en: 'Keep your torso angle fixed; reduce the load if your back rounds.',
      vi: 'Giữ nguyên góc nghiêng của thân người; giảm tạ nếu lưng bị cong.',
    },
    recommendation: {
      recommended: '4 × 6–10',
      rest: '2 min',
      restSec: 120,
      reps: '8–10',
    },
  },
  Cable_Crossover: {
    name: 'Cable Crossover',
    equipmentLabel: {
      en: 'Cable',
      vi: 'Cáp',
    },
    description: {
      en: 'A cable fly that keeps constant tension on the chest through the whole arc.',
      vi: 'Bài ép ngực với cáp, giữ lực căng liên tục lên cơ ngực trong suốt cung chuyển động.',
    },
    steps: [
      {
        title: {
          en: 'Set up',
          vi: 'Chuẩn bị',
        },
        text: {
          en: 'Pulleys high, a handle in each hand, step forward into a staggered stance.',
          vi: 'Đặt ròng rọc ở trên cao, mỗi tay cầm một tay cầm, bước lên trước với tư thế chân trước chân sau.',
        },
      },
      {
        title: {
          en: 'Fly',
          vi: 'Ép ngực',
        },
        text: {
          en: 'Bring the hands together in a wide arc in front of you, elbows slightly bent.',
          vi: 'Đưa hai tay vào nhau theo một cung rộng trước mặt, khuỷu tay hơi gập.',
        },
      },
      {
        title: {
          en: 'Return',
          vi: 'Trở về',
        },
        text: {
          en: 'Open the arms slowly until you feel a chest stretch.',
          vi: 'Mở tay ra chậm rãi đến khi cảm thấy căng ngực.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Turning it into a press',
        vi: 'Biến bài tập thành động tác đẩy',
      },
      {
        en: 'Too much weight',
        vi: 'Dùng tạ quá nặng',
      },
      {
        en: 'Overstretching the shoulders',
        vi: 'Kéo giãn vai quá mức',
      },
    ],
    safety: {
      en: 'Keep a soft, fixed elbow bend.',
      vi: 'Giữ khuỷu tay hơi gập và cố định.',
    },
    recommendation: {
      recommended: '3 × 12–15',
      rest: '60 s',
      restSec: 60,
      reps: '12–15',
    },
  },
  Cat_Stretch: {
    name: 'Cat–Cow',
  },
  'Chin-Up': {
    name: 'Chin-up',
    equipmentLabel: {
      en: 'Pull-up bar',
      vi: 'Xà đơn',
    },
    description: {
      en: 'An underhand vertical pull that hits the lats with extra biceps involvement.',
      vi: 'Bài kéo dọc tay ngửa, tác động vào cơ xô và huy động tay trước nhiều hơn.',
    },
    steps: [
      {
        title: {
          en: 'Grip',
          vi: 'Cầm xà',
        },
        text: {
          en: 'Hang from the bar with palms facing you, hands shoulder-width apart.',
          vi: 'Treo người trên xà, lòng bàn tay hướng về phía bạn, hai tay rộng bằng vai.',
        },
      },
      {
        title: {
          en: 'Pull',
          vi: 'Kéo lên',
        },
        text: {
          en: 'Pull your chest toward the bar, leading with the elbows.',
          vi: 'Kéo ngực về phía xà, dẫn động bằng khuỷu tay.',
        },
      },
      {
        title: {
          en: 'Lower',
          vi: 'Hạ xuống',
        },
        text: {
          en: 'Return to a full hang with control.',
          vi: 'Hạ người có kiểm soát về tư thế treo thẳng tay.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Swinging the legs',
        vi: 'Đung đưa chân',
      },
      {
        en: 'Not reaching full extension at the bottom',
        vi: 'Không duỗi thẳng tay hoàn toàn ở dưới',
      },
      {
        en: 'Shrugging at the top',
        vi: 'Nhún vai ở trên cùng',
      },
    ],
    safety: {
      en: 'Stop if you feel elbow pain; switch to a neutral grip.',
      vi: 'Dừng lại nếu thấy đau khuỷu tay; chuyển sang kiểu cầm trung tính.',
    },
    recommendation: {
      recommended: '3 × 6–10',
      rest: '2 min',
      restSec: 120,
      reps: '6–10',
    },
  },
  'Close-Grip_Barbell_Bench_Press': {
    name: 'Close-grip Bench Press',
    recommendation: {
      reps: '8–10',
    },
  },
  Crunches: {
    name: 'Crunch',
  },
  'Dips_-_Chest_Version': {
    name: 'Chest Dip',
    equipmentLabel: {
      en: 'Dip bars',
      vi: 'Xà kép',
    },
    description: {
      en: 'A bodyweight push with a forward lean that loads the lower chest and triceps. Add weight with a belt.',
      vi: 'Bài đẩy với trọng lượng cơ thể, nghiêng người về trước để tác động vào ngực dưới và tay sau. Có thể đeo thêm tạ bằng đai.',
    },
    steps: [
      {
        title: {
          en: 'Support',
          vi: 'Chống người',
        },
        text: {
          en: 'Hold yourself on the bars with arms locked.',
          vi: 'Chống người trên xà kép với hai tay khoá thẳng.',
        },
      },
      {
        title: {
          en: 'Lean',
          vi: 'Nghiêng người',
        },
        text: {
          en: 'Lean the torso forward slightly, elbows flaring a little.',
          vi: 'Hơi nghiêng thân về trước, khuỷu tay mở ra một chút.',
        },
      },
      {
        title: {
          en: 'Lower',
          vi: 'Hạ xuống',
        },
        text: {
          en: 'Descend until you feel a chest stretch, upper arms about parallel.',
          vi: 'Hạ người đến khi cảm thấy căng ngực, bắp tay trên gần song song với sàn.',
        },
      },
      {
        title: {
          en: 'Press',
          vi: 'Đẩy lên',
        },
        text: {
          en: 'Press back up to lockout.',
          vi: 'Đẩy người trở lên đến khi khoá khớp.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Going too deep for your shoulders',
        vi: 'Hạ quá sâu so với khả năng của vai',
      },
      {
        en: 'Shrugging at the bottom',
        vi: 'Nhún vai ở điểm thấp nhất',
      },
      {
        en: 'Swinging the legs',
        vi: 'Đung đưa chân',
      },
    ],
    safety: {
      en: 'Stop the descent before any front-shoulder pain.',
      vi: 'Dừng hạ người trước khi thấy đau ở phía trước vai.',
    },
    recommendation: {
      recommended: '3 × 8–12',
      rest: '90 s',
      restSec: 90,
      reps: '8–10',
    },
  },
  'Dips_-_Triceps_Version': {
    name: 'Triceps Dip',
  },
  Dumbbell_Bench_Press: {
    name: 'Dumbbell Bench Press',
    recommendation: {
      reps: '8–10',
    },
  },
  Dumbbell_Bicep_Curl: {
    name: 'Dumbbell Curl',
    equipmentLabel: {
      en: 'Dumbbells',
      vi: 'Tạ đơn',
    },
    description: {
      en: 'The classic biceps builder. Supinate (turn palms up) as you curl for a full contraction.',
      vi: 'Bài kinh điển để phát triển tay trước. Xoay ngửa cổ tay (lòng bàn tay hướng lên) khi cuốn tạ để co cơ tối đa.',
    },
    steps: [
      {
        title: {
          en: 'Stand',
          vi: 'Đứng',
        },
        text: {
          en: 'Hold dumbbells at your sides, palms forward, elbows close to the body.',
          vi: 'Cầm tạ đơn hai bên người, lòng bàn tay hướng về trước, khuỷu tay sát thân.',
        },
      },
      {
        title: {
          en: 'Curl',
          vi: 'Cuốn tạ',
        },
        text: {
          en: 'Curl the weights up without moving the upper arms.',
          vi: 'Cuốn tạ lên mà không di chuyển bắp tay trên.',
        },
      },
      {
        title: {
          en: 'Squeeze',
          vi: 'Siết',
        },
        text: {
          en: 'Squeeze the biceps at the top for a moment.',
          vi: 'Siết tay trước ở trên cùng trong giây lát.',
        },
      },
      {
        title: {
          en: 'Lower',
          vi: 'Hạ xuống',
        },
        text: {
          en: 'Lower slowly to full extension.',
          vi: 'Hạ chậm đến khi duỗi thẳng tay.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Swinging the torso',
        vi: 'Đung đưa thân người',
      },
      {
        en: 'Elbows drifting forward',
        vi: 'Khuỷu tay trôi về trước',
      },
      {
        en: 'Dropping the weights on the way down',
        vi: 'Thả rơi tạ khi hạ xuống',
      },
    ],
    safety: {
      en: 'Use a weight you can control for the full range.',
      vi: 'Dùng mức tạ bạn kiểm soát được trong toàn bộ biên độ.',
    },
    recommendation: {
      recommended: '3 × 10–12',
      rest: '60–90 s',
      restSec: 75,
      reps: '10–12',
    },
  },
  Dumbbell_Lunges: {
    name: 'Dumbbell Lunge',
    equipmentLabel: {
      en: 'Dumbbells',
      vi: 'Tạ đơn',
    },
    description: {
      en: 'A single-leg exercise for quads and glutes that also challenges balance.',
      vi: 'Bài tập một chân cho đùi trước và mông, đồng thời thử thách khả năng giữ thăng bằng.',
    },
    steps: [
      {
        title: {
          en: 'Stand',
          vi: 'Đứng',
        },
        text: {
          en: 'Hold dumbbells at your sides, feet hip-width.',
          vi: 'Cầm tạ đơn hai bên người, hai chân rộng bằng hông.',
        },
      },
      {
        title: {
          en: 'Step',
          vi: 'Bước',
        },
        text: {
          en: 'Step forward and lower until both knees are about 90°.',
          vi: 'Bước về trước và hạ người đến khi hai gối gập khoảng 90°.',
        },
      },
      {
        title: {
          en: 'Drive',
          vi: 'Đạp lên',
        },
        text: {
          en: 'Push through the front heel to return or step into the next lunge.',
          vi: 'Đạp bằng gót chân trước để trở về hoặc bước tiếp sang lunge kế tiếp.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Front knee collapsing inward',
        vi: 'Gối trước đổ vào trong',
      },
      {
        en: 'Stepping too short',
        vi: 'Bước quá ngắn',
      },
      {
        en: 'Leaning the torso far forward',
        vi: 'Đổ người quá nhiều về trước',
      },
    ],
    safety: {
      en: 'Use a clear path and lighter weights until balance is solid.',
      vi: 'Chọn lối đi thông thoáng và dùng tạ nhẹ hơn cho đến khi giữ thăng bằng vững.',
    },
    recommendation: {
      recommended: '3 × 10–12 / leg',
      rest: '90 s',
      restSec: 90,
      reps: '10–12',
    },
  },
  Face_Pull: {
    name: 'Face Pull',
    equipmentLabel: {
      en: 'Cable, rope',
      vi: 'Cáp, dây thừng',
    },
    description: {
      en: 'A rope pull to the face that strengthens rear delts and rotator cuff — great for shoulder health.',
      vi: 'Bài kéo dây thừng về phía mặt giúp tăng cường vai sau và nhóm cơ chóp xoay — rất tốt cho sức khoẻ khớp vai.',
    },
    steps: [
      {
        title: {
          en: 'Set up',
          vi: 'Chuẩn bị',
        },
        text: {
          en: 'Rope at upper-chest height, overhand grip, step back to tension.',
          vi: 'Đặt dây thừng ngang ngực trên, cầm sấp tay, lùi lại để tạo lực căng.',
        },
      },
      {
        title: {
          en: 'Pull',
          vi: 'Kéo',
        },
        text: {
          en: 'Pull the rope toward your face, splitting it apart and rotating the hands back.',
          vi: 'Kéo dây về phía mặt, tách hai đầu dây ra và xoay tay về sau.',
        },
      },
      {
        title: {
          en: 'Return',
          vi: 'Trở về',
        },
        text: {
          en: 'Extend the arms with control.',
          vi: 'Duỗi tay ra có kiểm soát.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Using too much weight',
        vi: 'Dùng tạ quá nặng',
      },
      {
        en: 'Pulling to the chest instead of the face',
        vi: 'Kéo về ngực thay vì về mặt',
      },
      {
        en: 'Leaning back',
        vi: 'Ngả người ra sau',
      },
    ],
    safety: {
      en: 'Keep the load light and the movement smooth.',
      vi: 'Giữ mức tạ nhẹ và chuyển động mượt mà.',
    },
    recommendation: {
      recommended: '3 × 12–15',
      rest: '60 s',
      restSec: 60,
      reps: '12–15',
    },
  },
  Farmers_Walk: {
    name: 'Farmer’s Walk',
    equipmentLabel: {
      en: 'Dumbbells or handles',
      vi: 'Tạ đơn hoặc tay cầm',
    },
    description: {
      en: 'A loaded carry that builds grip, traps, core and conditioning.',
      vi: 'Bài mang vác tạ giúp tăng sức nắm, cơ cầu vai, core và thể lực.',
    },
    steps: [
      {
        title: {
          en: 'Pick up',
          vi: 'Nhấc tạ',
        },
        text: {
          en: 'Deadlift heavy weights from the floor with a neutral spine.',
          vi: 'Nhấc tạ nặng từ sàn như deadlift, giữ cột sống trung tính.',
        },
      },
      {
        title: {
          en: 'Walk',
          vi: 'Đi bộ',
        },
        text: {
          en: 'Walk with short, quick steps, shoulders back and tall posture.',
          vi: 'Đi với những bước ngắn và nhanh, vai mở, tư thế thẳng.',
        },
      },
      {
        title: {
          en: 'Set down',
          vi: 'Đặt tạ',
        },
        text: {
          en: 'Stop, then lower the weights with a controlled hinge.',
          vi: 'Dừng lại, rồi gập hông hạ tạ xuống có kiểm soát.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Leaning to one side',
        vi: 'Nghiêng người sang một bên',
      },
      {
        en: 'Rounding the shoulders',
        vi: 'Gù vai',
      },
      {
        en: 'Long, unstable strides',
        vi: 'Bước dài, thiếu ổn định',
      },
    ],
    safety: {
      en: 'Clear the walking path and set weights down rather than dropping them.',
      vi: 'Dọn trống lối đi và đặt tạ xuống thay vì thả rơi.',
    },
    recommendation: {
      recommended: '3 × 30–40 m',
      rest: '90 s',
      restSec: 90,
      reps: '40 m',
    },
  },
  Goblet_Squat: {
    name: 'Goblet Squat',
    equipmentLabel: {
      en: 'Dumbbell or kettlebell',
      vi: 'Tạ đơn hoặc tạ ấm',
    },
    description: {
      en: 'A front-loaded squat that teaches great squat mechanics — ideal for beginners.',
      vi: 'Bài squat cầm tạ phía trước giúp học kỹ thuật squat chuẩn — lý tưởng cho người mới.',
    },
    steps: [
      {
        title: {
          en: 'Hold',
          vi: 'Cầm tạ',
        },
        text: {
          en: 'Hold a dumbbell vertically at your chest.',
          vi: 'Cầm một quả tạ đơn dựng đứng trước ngực.',
        },
      },
      {
        title: {
          en: 'Squat',
          vi: 'Squat',
        },
        text: {
          en: 'Sit down between the heels, elbows inside the knees.',
          vi: 'Ngồi xuống giữa hai gót chân, khuỷu tay nằm phía trong đầu gối.',
        },
      },
      {
        title: {
          en: 'Stand',
          vi: 'Đứng lên',
        },
        text: {
          en: 'Drive up through the whole foot.',
          vi: 'Đạp bằng cả bàn chân để đứng lên.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Heels lifting',
        vi: 'Nhấc gót chân',
      },
      {
        en: 'Rounding forward',
        vi: 'Cong người về trước',
      },
      {
        en: 'Knees caving in',
        vi: 'Gối chụm vào trong',
      },
    ],
    safety: {
      en: 'Keep the weight close to the chest.',
      vi: 'Giữ tạ sát ngực.',
    },
    recommendation: {
      recommended: '3 × 10–12',
      rest: '90 s',
      restSec: 90,
      reps: '10–12',
    },
  },
  Hammer_Curls: {
    name: 'Hammer Curl',
    equipmentLabel: {
      en: 'Dumbbells',
      vi: 'Tạ đơn',
    },
    description: {
      en: 'A neutral-grip curl that targets the brachialis and forearms along with the biceps.',
      vi: 'Bài cuốn tạ cầm trung tính, tác động vào cơ cánh tay và cẳng tay cùng với tay trước.',
    },
    steps: [
      {
        title: {
          en: 'Grip',
          vi: 'Cầm tạ',
        },
        text: {
          en: 'Hold dumbbells with palms facing your body.',
          vi: 'Cầm tạ đơn với lòng bàn tay hướng vào thân.',
        },
      },
      {
        title: {
          en: 'Curl',
          vi: 'Cuốn tạ',
        },
        text: {
          en: 'Curl up keeping the thumbs on top, elbows pinned.',
          vi: 'Cuốn tạ lên với ngón cái hướng lên trên, khuỷu tay cố định.',
        },
      },
      {
        title: {
          en: 'Lower',
          vi: 'Hạ xuống',
        },
        text: {
          en: 'Lower with control.',
          vi: 'Hạ tạ có kiểm soát.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Swinging',
        vi: 'Đung đưa người',
      },
      {
        en: 'Rotating the wrists',
        vi: 'Xoay cổ tay',
      },
      {
        en: 'Short range of motion',
        vi: 'Biên độ chuyển động ngắn',
      },
    ],
    safety: {
      en: 'Keep wrists neutral and stop if you feel elbow pain.',
      vi: 'Giữ cổ tay ở vị trí trung tính và dừng lại nếu thấy đau khuỷu tay.',
    },
    recommendation: {
      recommended: '3 × 10–12',
      rest: '60–90 s',
      restSec: 75,
      reps: '10–12',
    },
  },
  Hanging_Leg_Raise: {
    name: 'Hanging Leg Raise',
    equipmentLabel: {
      en: 'Pull-up bar',
      vi: 'Xà đơn',
    },
    description: {
      en: 'An advanced ab exercise that trains the lower abs and hip flexors from a hang.',
      vi: 'Bài tập bụng nâng cao, rèn luyện bụng dưới và cơ gập hông ở tư thế treo người.',
    },
    steps: [
      {
        title: {
          en: 'Hang',
          vi: 'Treo người',
        },
        text: {
          en: 'Hang from a bar with straight arms.',
          vi: 'Treo người trên xà với hai tay thẳng.',
        },
      },
      {
        title: {
          en: 'Raise',
          vi: 'Nâng chân',
        },
        text: {
          en: 'Raise the legs by curling the pelvis up, without swinging.',
          vi: 'Nâng chân lên bằng cách cuộn khung chậu lên, không đung đưa.',
        },
      },
      {
        title: {
          en: 'Lower',
          vi: 'Hạ xuống',
        },
        text: {
          en: 'Lower slowly back to the hang.',
          vi: 'Hạ chậm về tư thế treo.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Swinging for momentum',
        vi: 'Đung đưa lấy đà',
      },
      {
        en: 'Only lifting the knees without tilting the pelvis',
        vi: 'Chỉ nâng gối mà không cuộn khung chậu',
      },
      {
        en: 'Dropping the legs',
        vi: 'Thả rơi chân',
      },
    ],
    safety: {
      en: 'Bend the knees to make it easier.',
      vi: 'Gập gối để giảm độ khó.',
    },
    recommendation: {
      recommended: '3 × 8–15',
      rest: '60–90 s',
      restSec: 75,
      reps: '10–12',
    },
  },
  Incline_Dumbbell_Press: {
    name: 'Incline Dumbbell Press',
    equipmentLabel: {
      en: 'Dumbbells, bench',
      vi: 'Tạ đơn, ghế',
    },
    description: {
      en: 'A pressing movement on a 30–45° bench that emphasises the upper chest and front delts with a long range of motion.',
      vi: 'Bài đẩy trên ghế dốc 30–45°, tập trung vào ngực trên và vai trước với biên độ chuyển động dài.',
    },
    steps: [
      {
        title: {
          en: 'Set the bench',
          vi: 'Chỉnh ghế',
        },
        text: {
          en: 'Set an incline of 30–45°. Sit back with the dumbbells resting on your thighs.',
          vi: 'Đặt ghế dốc 30–45°. Ngồi tựa ra sau, đặt tạ đơn trên đùi.',
        },
      },
      {
        title: {
          en: 'Kick up',
          vi: 'Đưa tạ lên',
        },
        text: {
          en: 'Lie back, using your knees to bring the dumbbells to shoulder level, palms forward.',
          vi: 'Nằm xuống, dùng đầu gối hất tạ lên ngang vai, lòng bàn tay hướng về phía trước.',
        },
      },
      {
        title: {
          en: 'Press',
          vi: 'Đẩy lên',
        },
        text: {
          en: 'Press up and slightly in until arms are straight, without clanking the bells.',
          vi: 'Đẩy tạ lên và hơi khép vào trong đến khi thẳng tay, không để hai quả tạ va vào nhau.',
        },
      },
      {
        title: {
          en: 'Lower',
          vi: 'Hạ xuống',
        },
        text: {
          en: 'Lower under control until you feel a stretch across the chest, elbows ~45°.',
          vi: 'Hạ tạ có kiểm soát đến khi cảm thấy căng ngang ngực, khuỷu tay khoảng 45°.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Bench set too steep (turns into a shoulder press)',
        vi: 'Chỉnh ghế quá dốc (biến thành bài đẩy vai)',
      },
      {
        en: 'Dropping the dumbbells too fast',
        vi: 'Hạ tạ quá nhanh',
      },
      {
        en: 'Arching the lower back off the bench',
        vi: 'Ưỡn lưng dưới khỏi ghế',
      },
    ],
    safety: {
      en: 'Bring the dumbbells back to your thighs before sitting up; do not drop them out to the side.',
      vi: 'Đưa tạ về lại trên đùi trước khi ngồi dậy; không thả tạ sang hai bên.',
    },
    breathing: {
      en: 'Inhale on the way down, exhale as you press.',
      vi: 'Hít vào khi hạ tạ, thở ra khi đẩy lên.',
    },
    recommendation: {
      recommended: '3 × 8–12',
      rest: '2 min',
      restSec: 120,
      reps: '8–10',
    },
  },
  // Nguồn không có bước nào: viết bổ sung (không có trong FitTrack).
  Iron_Cross: {
    steps: [
      {
        text: {
          en: 'Stand with your feet shoulder-width apart, holding a dumbbell in each hand at your sides with palms facing in.',
          vi: 'Đứng hai chân rộng bằng vai, mỗi tay cầm một tạ đơn để dọc thân, lòng bàn tay hướng vào trong.',
        },
      },
      {
        text: {
          en: 'Push your hips back and squat down while raising the dumbbells straight in front of you to shoulder height.',
          vi: 'Đẩy hông ra sau và hạ người xuống tư thế squat, đồng thời nâng thẳng tạ ra phía trước tới ngang vai.',
        },
      },
      {
        text: {
          en: 'At the bottom, open your arms out to the sides, keeping them straight and at shoulder height, to form a cross.',
          vi: 'Ở điểm thấp nhất, mở rộng hai tay sang hai bên, giữ tay thẳng và ngang vai, tạo thành hình chữ thập.',
        },
      },
      {
        text: {
          en: 'Bring your arms back to the front, then stand up while lowering the dumbbells to your sides. Repeat.',
          vi: 'Đưa tay về phía trước, rồi đứng lên đồng thời hạ tạ về hai bên thân. Lặp lại.',
        },
      },
    ],
  },
  Leg_Extensions: {
    name: 'Leg Extension',
    equipmentLabel: {
      en: 'Machine',
      vi: 'Máy',
    },
    description: {
      en: 'A machine isolation exercise for the quadriceps.',
      vi: 'Bài đơn khớp trên máy cho đùi trước.',
    },
    steps: [
      {
        title: {
          en: 'Set up',
          vi: 'Chuẩn bị',
        },
        text: {
          en: 'Knees in line with the pivot, pad on the lower shins.',
          vi: 'Đầu gối thẳng hàng với trục xoay, đệm đặt ở phần dưới ống chân.',
        },
      },
      {
        title: {
          en: 'Extend',
          vi: 'Duỗi chân',
        },
        text: {
          en: 'Straighten the legs and squeeze the quads.',
          vi: 'Duỗi thẳng chân và siết đùi trước.',
        },
      },
      {
        title: {
          en: 'Lower',
          vi: 'Hạ xuống',
        },
        text: {
          en: 'Lower slowly.',
          vi: 'Hạ chậm.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Kicking the weight up',
        vi: 'Đá tạ lên',
      },
      {
        en: 'Lifting the hips',
        vi: 'Nhấc hông',
      },
      {
        en: 'Dropping the weight',
        vi: 'Thả rơi tạ',
      },
    ],
    safety: {
      en: 'Avoid if you have patellar pain; use a moderate load.',
      vi: 'Tránh bài này nếu bạn bị đau xương bánh chè; dùng mức tạ vừa phải.',
    },
    recommendation: {
      recommended: '3 × 12–15',
      rest: '60 s',
      restSec: 60,
      reps: '12–15',
    },
  },
  Leg_Press: {
    name: 'Leg Press',
    equipmentLabel: {
      en: 'Machine',
      vi: 'Máy',
    },
    description: {
      en: 'A machine squat pattern that lets you load the quads and glutes heavily with back support.',
      vi: 'Bài đạp đùi trên máy theo kiểu squat, cho phép tập đùi trước và mông với mức tạ nặng trong khi lưng vẫn được đỡ.',
    },
    steps: [
      {
        title: {
          en: 'Position',
          vi: 'Vào vị trí',
        },
        text: {
          en: 'Sit with your back flat on the pad, feet shoulder-width on the platform.',
          vi: 'Ngồi áp lưng phẳng vào đệm, đặt hai chân rộng bằng vai trên bàn đạp.',
        },
      },
      {
        title: {
          en: 'Release',
          vi: 'Mở chốt',
        },
        text: {
          en: 'Unlock the safeties and straighten the legs without locking the knees.',
          vi: 'Mở chốt an toàn và duỗi chân mà không khoá cứng đầu gối.',
        },
      },
      {
        title: {
          en: 'Lower',
          vi: 'Hạ xuống',
        },
        text: {
          en: 'Lower until knees reach ~90° without the lower back lifting.',
          vi: 'Hạ đến khi gối khoảng 90° mà lưng dưới không nhấc khỏi đệm.',
        },
      },
      {
        title: {
          en: 'Press',
          vi: 'Đạp lên',
        },
        text: {
          en: 'Press through the whole foot back to the start.',
          vi: 'Đạp bằng cả bàn chân để trở về vị trí ban đầu.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Lower back rounding off the pad',
        vi: 'Lưng dưới cong và nhấc khỏi đệm',
      },
      {
        en: 'Locking the knees hard at the top',
        vi: 'Khoá cứng đầu gối ở trên cùng',
      },
      {
        en: 'Knees caving in',
        vi: 'Gối chụm vào trong',
      },
    ],
    safety: {
      en: 'Always re-engage the safety stops before getting out.',
      vi: 'Luôn gài lại chốt an toàn trước khi ra khỏi máy.',
    },
    recommendation: {
      recommended: '3 × 10–12',
      rest: '2 min',
      restSec: 120,
      reps: '10–12',
    },
  },
  // Nguồn thiếu bước kéo tạ lên (chỉ có tư thế bắt đầu và "đưa tạ về"): viết bổ sung (không có trong FitTrack).
  Leverage_Deadlift: {
    steps: [
      {
        text: {
          en: 'Load the machine to an appropriate weight and stand directly between the handles. Grasp the bottom handles, lower your hips as you take a breath, look forward and keep your chest up and back flat. This will be your starting position.',
          vi: 'Lắp mức tạ phù hợp và đứng ngay giữa hai tay cầm. Nắm tay cầm dưới, hít một hơi và hạ hông, mắt nhìn thẳng, ngực ưỡn, lưng thẳng. Đây là tư thế bắt đầu.',
        },
      },
      {
        text: {
          en: 'Drive through your heels and extend your knees and hips together to lift the handles, keeping your arms straight and back flat.',
          vi: 'Đạp qua gót chân, duỗi gối và hông cùng lúc để nâng tay cầm lên, giữ tay thẳng và lưng thẳng.',
        },
      },
      {
        text: {
          en: 'Stand fully upright at the top and squeeze your glutes. Do not lean back or shrug. Exhale as you finish the lift.',
          vi: 'Đứng thẳng hoàn toàn ở điểm cao nhất và siết cơ mông. Không ngả người ra sau, không nhún vai. Thở ra khi kết thúc động tác nâng.',
        },
      },
      {
        text: {
          en: 'Lower the handles under control by pushing your hips back and bending your knees until the weight nearly touches the stops. Repeat.',
          vi: 'Hạ tay cầm có kiểm soát bằng cách đẩy hông ra sau và gập gối đến khi tạ gần chạm điểm dừng. Lặp lại.',
        },
      },
    ],
  },
  Lying_Leg_Curls: {
    name: 'Lying Leg Curl',
    equipmentLabel: {
      en: 'Machine',
      vi: 'Máy',
    },
    description: {
      en: 'A machine isolation exercise for the hamstrings.',
      vi: 'Bài đơn khớp trên máy cho đùi sau.',
    },
    steps: [
      {
        title: {
          en: 'Set up',
          vi: 'Chuẩn bị',
        },
        text: {
          en: 'Lie face down with the pad just above your heels, knees just off the bench.',
          vi: 'Nằm sấp với đệm ngay trên gót chân, đầu gối vừa ra khỏi mép ghế.',
        },
      },
      {
        title: {
          en: 'Curl',
          vi: 'Cuốn chân',
        },
        text: {
          en: 'Curl the heels toward the glutes, keeping hips on the bench.',
          vi: 'Cuốn gót chân về phía mông, giữ hông áp sát ghế.',
        },
      },
      {
        title: {
          en: 'Lower',
          vi: 'Hạ xuống',
        },
        text: {
          en: 'Lower slowly to almost straight.',
          vi: 'Hạ chậm đến khi chân gần thẳng.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Hips lifting off the bench',
        vi: 'Nhấc hông khỏi ghế',
      },
      {
        en: 'Swinging the weight',
        vi: 'Vung tạ',
      },
      {
        en: 'Partial reps',
        vi: 'Chỉ làm nửa rep',
      },
    ],
    safety: {
      en: 'Adjust the machine so knees line up with its pivot.',
      vi: 'Chỉnh máy sao cho đầu gối thẳng hàng với trục xoay.',
    },
    recommendation: {
      recommended: '3 × 10–15',
      rest: '60–90 s',
      restSec: 75,
      reps: '10–12',
    },
  },
  Mountain_Climbers: {
    name: 'Mountain Climbers',
  },
  'One-Arm_Kettlebell_Swings': {
    name: 'Kettlebell Swing (one arm)',
    // Nguồn không có bước nào: viết bổ sung (FitTrack chỉ ghi đè tên).
    steps: [
      {
        text: {
          en: 'Stand with your feet slightly wider than shoulder-width and a kettlebell on the floor in front of you.',
          vi: 'Đứng hai chân rộng hơn vai một chút, đặt tạ ấm trên sàn phía trước.',
        },
      },
      {
        text: {
          en: 'Hinge at the hips with a flat back, grab the handle with one hand and hike the kettlebell back between your legs.',
          vi: 'Gập hông, giữ lưng thẳng, một tay nắm quai tạ và đưa tạ ra sau giữa hai chân.',
        },
      },
      {
        text: {
          en: 'Drive your hips forward forcefully to swing the kettlebell up to chest height, keeping the arm relaxed.',
          vi: 'Đẩy hông ra trước thật mạnh để tạ văng lên ngang ngực; tay chỉ giữ tạ, không kéo bằng tay.',
        },
      },
      {
        text: {
          en: 'Let the kettlebell fall back between your legs, hinging at the hips, and go straight into the next rep. Switch hands after the set.',
          vi: 'Để tạ rơi về giữa hai chân, gập hông theo, rồi chuyển ngay sang lần tiếp theo. Hết hiệp thì đổi tay.',
        },
      },
    ],
  },
  Plank: {
    name: 'Plank',
    equipmentLabel: {
      en: 'Bodyweight',
      vi: 'Trọng lượng cơ thể',
    },
    description: {
      en: 'An isometric core hold that trains the abs and deep stabilisers to resist extension.',
      vi: 'Bài giữ tĩnh cho core, rèn luyện cơ bụng và các cơ ổn định sâu để chống lại việc ưỡn lưng.',
    },
    steps: [
      {
        title: {
          en: 'Set up',
          vi: 'Chuẩn bị',
        },
        text: {
          en: 'Forearms on the floor, elbows under the shoulders.',
          vi: 'Đặt cẳng tay xuống sàn, khuỷu tay ngay dưới vai.',
        },
      },
      {
        title: {
          en: 'Brace',
          vi: 'Siết core',
        },
        text: {
          en: 'Lift the hips to form a straight line from head to heels; squeeze glutes and abs.',
          vi: 'Nâng hông để cơ thể thành một đường thẳng từ đầu đến gót; siết mông và cơ bụng.',
        },
      },
      {
        title: {
          en: 'Hold',
          vi: 'Giữ',
        },
        text: {
          en: 'Hold the position, breathing steadily.',
          vi: 'Giữ nguyên tư thế, thở đều.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Hips sagging or piking up',
        vi: 'Võng hông hoặc đẩy hông quá cao',
      },
      {
        en: 'Holding the breath',
        vi: 'Nín thở',
      },
      {
        en: 'Looking up and straining the neck',
        vi: 'Ngước nhìn lên làm căng cổ',
      },
    ],
    safety: {
      en: 'Stop when you can no longer hold a straight line.',
      vi: 'Dừng lại khi bạn không còn giữ được cơ thể thẳng hàng.',
    },
    breathing: {
      en: 'Breathe steadily through the nose while keeping the brace.',
      vi: 'Thở đều bằng mũi trong khi vẫn siết chặt core.',
    },
    recommendation: {
      recommended: '3 × 30–60 s',
      rest: '60 s',
      restSec: 60,
      reps: '45 s',
    },
  },
  Pullups: {
    name: 'Pull-up',
    equipmentLabel: {
      en: 'Pull-up bar',
      vi: 'Xà đơn',
    },
    description: {
      en: 'A bodyweight vertical pull that builds the lats, upper back and biceps. Add weight once you can do 10 clean reps.',
      vi: 'Bài kéo dọc với trọng lượng cơ thể giúp phát triển cơ xô, lưng trên và tay trước. Hãy đeo thêm tạ khi bạn làm được 10 rep chuẩn.',
    },
    steps: [
      {
        title: {
          en: 'Hang',
          vi: 'Treo người',
        },
        text: {
          en: 'Grip the bar slightly wider than shoulders, palms facing away, arms fully extended.',
          vi: 'Nắm xà rộng hơn vai một chút, lòng bàn tay hướng ra ngoài, duỗi thẳng tay hoàn toàn.',
        },
      },
      {
        title: {
          en: 'Set the shoulders',
          vi: 'Cố định vai',
        },
        text: {
          en: 'Pull the shoulder blades down and back before bending the arms.',
          vi: 'Kéo bả vai xuống và ra sau trước khi gập tay.',
        },
      },
      {
        title: {
          en: 'Pull',
          vi: 'Kéo lên',
        },
        text: {
          en: 'Drive the elbows down toward your hips until your chin clears the bar.',
          vi: 'Kéo khuỷu tay xuống về phía hông đến khi cằm vượt qua xà.',
        },
      },
      {
        title: {
          en: 'Lower',
          vi: 'Hạ xuống',
        },
        text: {
          en: 'Lower under control all the way back to a dead hang.',
          vi: 'Hạ người có kiểm soát về tư thế treo thẳng tay hoàn toàn.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Kipping or swinging for momentum',
        vi: 'Đu người (kipping) hoặc lắc người lấy đà',
      },
      {
        en: 'Half reps that never reach a full hang',
        vi: 'Chỉ làm nửa rep, không về hết tư thế treo',
      },
      {
        en: 'Craning the neck to reach the bar',
        vi: 'Vươn cổ để chạm tới xà',
      },
    ],
    safety: {
      en: 'Use a band or assisted machine if you cannot yet do full reps. Avoid dropping off the bar from the top.',
      vi: 'Dùng dây kháng lực hoặc máy hỗ trợ nếu bạn chưa làm được rep đầy đủ. Tránh buông xà khi đang ở trên cao.',
    },
    breathing: {
      en: 'Exhale as you pull up, inhale as you lower.',
      vi: 'Thở ra khi kéo lên, hít vào khi hạ xuống.',
    },
    recommendation: {
      recommended: '4 × 5–10',
      rest: '2 min',
      restSec: 120,
      reps: '6–10',
    },
  },
  // Nguồn không có bước nào: viết bổ sung (không có trong FitTrack).
  Push_Press: {
    steps: [
      {
        text: {
          en: 'Rest a barbell on the front of your shoulders with a grip slightly wider than shoulder-width, feet hip-width apart.',
          vi: 'Đặt thanh đòn trước vai, nắm rộng hơn vai một chút, hai chân rộng bằng hông.',
        },
      },
      {
        text: {
          en: 'Keeping your torso upright, dip a short distance by bending your knees slightly.',
          vi: 'Giữ thân thẳng, khuỵu gối nhẹ để hạ người một đoạn ngắn.',
        },
      },
      {
        text: {
          en: 'Drive up through your legs explosively and use that momentum to press the bar overhead until your arms are locked out.',
          vi: 'Đạp chân bật lên thật nhanh và tận dụng đà đó để đẩy thanh đòn lên quá đầu tới khi duỗi thẳng tay.',
        },
      },
      {
        text: {
          en: 'Lower the bar back to your shoulders under control, absorbing it with a slight knee bend. Repeat.',
          vi: 'Hạ thanh đòn về vai có kiểm soát, khuỵu gối nhẹ để đỡ lực. Lặp lại.',
        },
      },
    ],
  },
  Pushups: {
    name: 'Push-up',
    equipmentLabel: {
      en: 'Bodyweight',
      vi: 'Trọng lượng cơ thể',
    },
    description: {
      en: 'A bodyweight press for chest, shoulders and triceps that also trains core stability.',
      vi: 'Bài đẩy với trọng lượng cơ thể cho ngực, vai và tay sau, đồng thời rèn luyện sự ổn định của core.',
    },
    steps: [
      {
        title: {
          en: 'Plank',
          vi: 'Tư thế plank',
        },
        text: {
          en: 'Hands slightly wider than shoulders, body in a straight line.',
          vi: 'Hai tay đặt rộng hơn vai một chút, cơ thể thành một đường thẳng.',
        },
      },
      {
        title: {
          en: 'Lower',
          vi: 'Hạ xuống',
        },
        text: {
          en: 'Lower the chest toward the floor, elbows about 45° from the body.',
          vi: 'Hạ ngực về phía sàn, khuỷu tay mở khoảng 45° so với thân.',
        },
      },
      {
        title: {
          en: 'Press',
          vi: 'Đẩy lên',
        },
        text: {
          en: 'Push the floor away to full arm extension.',
          vi: 'Đẩy sàn ra xa đến khi duỗi thẳng tay.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Hips sagging',
        vi: 'Võng hông',
      },
      {
        en: 'Elbows flaring wide',
        vi: 'Mở khuỷu tay quá rộng',
      },
      {
        en: 'Partial range of motion',
        vi: 'Biên độ chuyển động không đầy đủ',
      },
    ],
    safety: {
      en: 'Elevate the hands on a bench to make it easier while you build strength.',
      vi: 'Chống tay lên ghế để giảm độ khó trong lúc bạn tăng dần sức mạnh.',
    },
    recommendation: {
      recommended: '3 × 10–20',
      rest: '60–90 s',
      restSec: 75,
      reps: '12–15',
    },
  },
  Romanian_Deadlift: {
    name: 'Romanian Deadlift',
    groups: ['Hamstrings', 'Glutes', 'Back'],
    equipmentLabel: {
      en: 'Barbell',
      vi: 'Thanh đòn',
    },
    description: {
      en: 'A top-down hinge that loads the hamstrings and glutes through a long stretch.',
      vi: 'Bài gập hông bắt đầu từ trên xuống, tác động vào đùi sau và mông qua biên độ kéo giãn dài.',
    },
    steps: [
      {
        title: {
          en: 'Start tall',
          vi: 'Đứng thẳng',
        },
        text: {
          en: 'Hold the bar at the hips with a shoulder-width grip, knees soft.',
          vi: 'Cầm thanh đòn ngang hông, tay rộng bằng vai, gối hơi chùng.',
        },
      },
      {
        title: {
          en: 'Hinge',
          vi: 'Gập hông',
        },
        text: {
          en: 'Push the hips back and slide the bar down the thighs, keeping the back flat.',
          vi: 'Đẩy hông ra sau và trượt thanh đòn dọc theo đùi, giữ lưng thẳng.',
        },
      },
      {
        title: {
          en: 'Stretch',
          vi: 'Kéo giãn',
        },
        text: {
          en: 'Lower to just below the knees or until the hamstrings are fully stretched.',
          vi: 'Hạ xuống ngay dưới đầu gối hoặc đến khi đùi sau căng hết mức.',
        },
      },
      {
        title: {
          en: 'Return',
          vi: 'Trở về',
        },
        text: {
          en: 'Drive the hips forward to stand tall, squeezing the glutes.',
          vi: 'Đẩy hông ra trước để đứng thẳng, siết mông.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Squatting the weight down instead of hinging',
        vi: 'Ngồi xuống như squat thay vì gập hông',
      },
      {
        en: 'Rounding the back to reach lower',
        vi: 'Cong lưng để hạ thấp hơn',
      },
      {
        en: 'Letting the bar float away from the legs',
        vi: 'Để thanh đòn trôi xa khỏi chân',
      },
    ],
    safety: {
      en: 'Only go as low as you can keep a neutral spine.',
      vi: 'Chỉ hạ thấp đến mức bạn vẫn giữ được cột sống trung tính.',
    },
    breathing: {
      en: 'Inhale on the way down, exhale as you stand.',
      vi: 'Hít vào khi hạ xuống, thở ra khi đứng lên.',
    },
    recommendation: {
      recommended: '3 × 8–10',
      rest: '2 min',
      restSec: 120,
      reps: '8–10',
    },
  },
  Russian_Twist: {
    name: 'Russian Twist',
  },
  Seated_Cable_Rows: {
    name: 'Seated Cable Row',
    equipmentLabel: {
      en: 'Cable',
      vi: 'Cáp',
    },
    description: {
      en: 'A controlled horizontal pull that builds the mid-back and lats with constant cable tension.',
      vi: 'Bài kéo ngang có kiểm soát giúp phát triển lưng giữa và cơ xô với lực căng cáp liên tục.',
    },
    steps: [
      {
        title: {
          en: 'Sit',
          vi: 'Ngồi vào máy',
        },
        text: {
          en: 'Feet on the platform, knees slightly bent, grab the handle with a neutral grip.',
          vi: 'Đặt chân lên bàn đạp, gối hơi gập, cầm tay cầm với kiểu cầm trung tính.',
        },
      },
      {
        title: {
          en: 'Sit tall',
          vi: 'Ngồi thẳng',
        },
        text: {
          en: 'Lean back to vertical with a proud chest.',
          vi: 'Ngả người về tư thế thẳng đứng, ưỡn ngực.',
        },
      },
      {
        title: {
          en: 'Row',
          vi: 'Kéo',
        },
        text: {
          en: 'Pull the handle to your stomach, squeezing the shoulder blades.',
          vi: 'Kéo tay cầm về phía bụng, siết hai bả vai.',
        },
      },
      {
        title: {
          en: 'Return',
          vi: 'Trở về',
        },
        text: {
          en: 'Let the arms extend forward with control, feeling the stretch.',
          vi: 'Duỗi tay về phía trước có kiểm soát, cảm nhận độ căng.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Rocking the torso back and forth',
        vi: 'Đung đưa thân người ra trước ra sau',
      },
      {
        en: 'Shrugging the shoulders',
        vi: 'Nhún vai',
      },
      {
        en: 'Letting the weight stack slam',
        vi: 'Để các cục tạ va mạnh vào nhau',
      },
    ],
    safety: {
      en: 'Keep a neutral spine; avoid rounding forward to reach further.',
      vi: 'Giữ cột sống trung tính; tránh cong người về trước để với xa hơn.',
    },
    recommendation: {
      recommended: '3 × 10–12',
      rest: '90 s',
      restSec: 90,
      reps: '10–12',
    },
  },
  // Nguồn không có bước nào: viết bổ sung (không có trong FitTrack).
  Side_Bridge: {
    steps: [
      {
        text: {
          en: 'Lie on your side with your legs straight, propped up on your forearm with the elbow directly under the shoulder.',
          vi: 'Nằm nghiêng, hai chân duỗi thẳng, chống người trên cẳng tay, khuỷu tay đặt ngay dưới vai.',
        },
      },
      {
        text: {
          en: 'Lift your hips off the floor so your body forms a straight line from head to feet.',
          vi: 'Nâng hông khỏi sàn để thân người tạo thành một đường thẳng từ đầu tới chân.',
        },
      },
      {
        text: {
          en: 'Hold the position, keeping your abs tight and breathing steadily.',
          vi: 'Giữ tư thế, siết bụng và thở đều.',
        },
      },
      {
        text: {
          en: 'Lower your hips back to the floor, then repeat on the other side.',
          vi: 'Hạ hông xuống sàn, rồi làm bên còn lại.',
        },
      },
    ],
  },
  // Nguồn không có bước nào: viết bổ sung (không có trong FitTrack).
  Side_Jackknife: {
    steps: [
      {
        text: {
          en: 'Lie on your side with your legs straight and stacked, lower arm on the floor for support and upper hand behind your head.',
          vi: 'Nằm nghiêng, hai chân duỗi thẳng chồng lên nhau, tay dưới đặt trên sàn để giữ thăng bằng, tay trên đặt sau đầu.',
        },
      },
      {
        text: {
          en: 'Contract your obliques to raise your legs and upper torso toward each other, keeping the legs together.',
          vi: 'Siết cơ liên sườn để nâng đồng thời hai chân và phần thân trên về phía nhau, giữ hai chân khép.',
        },
      },
      {
        text: {
          en: 'Pause briefly at the top, then lower back to the start under control.',
          vi: 'Dừng một nhịp ở điểm cao nhất, rồi hạ về vị trí ban đầu có kiểm soát.',
        },
      },
      {
        text: {
          en: 'Complete the set, then repeat on the other side.',
          vi: 'Làm hết hiệp, rồi đổi sang bên còn lại.',
        },
      },
    ],
  },
  Side_Lateral_Raise: {
    name: 'Dumbbell Lateral Raise',
    equipmentLabel: {
      en: 'Dumbbells',
      vi: 'Tạ đơn',
    },
    description: {
      en: 'An isolation raise for the side delts — the key to broader-looking shoulders.',
      vi: 'Bài nâng tạ đơn khớp cho vai giữa — chìa khoá để bờ vai trông rộng hơn.',
    },
    steps: [
      {
        title: {
          en: 'Stand',
          vi: 'Đứng',
        },
        text: {
          en: 'Dumbbells at your sides, slight bend in the elbows.',
          vi: 'Cầm tạ đơn hai bên người, khuỷu tay hơi gập.',
        },
      },
      {
        title: {
          en: 'Raise',
          vi: 'Nâng lên',
        },
        text: {
          en: 'Lift the arms out to the sides until they are level with the shoulders.',
          vi: 'Nâng hai tay sang ngang đến khi ngang vai.',
        },
      },
      {
        title: {
          en: 'Lower',
          vi: 'Hạ xuống',
        },
        text: {
          en: 'Lower slowly, keeping tension on the delts.',
          vi: 'Hạ chậm, giữ cơ vai luôn căng.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Swinging the weights up',
        vi: 'Vung tạ lên',
      },
      {
        en: 'Shrugging the traps',
        vi: 'Nhún cơ cầu vai',
      },
      {
        en: 'Raising above shoulder height',
        vi: 'Nâng cao quá vai',
      },
    ],
    safety: {
      en: 'Light weights and strict reps — this muscle is small.',
      vi: 'Dùng tạ nhẹ và thực hiện chuẩn từng rep — nhóm cơ này nhỏ.',
    },
    recommendation: {
      recommended: '4 × 12–15',
      rest: '60 s',
      restSec: 60,
      reps: '12–15',
    },
  },
  Standing_Calf_Raises: {
    name: 'Standing Calf Raise',
    equipmentLabel: {
      en: 'Machine',
      vi: 'Máy',
    },
    description: {
      en: 'Builds the calves through a full stretch and a hard squeeze at the top.',
      vi: 'Phát triển bắp chân với biên độ kéo giãn đầy đủ và siết mạnh ở điểm cao nhất.',
    },
    steps: [
      {
        title: {
          en: 'Set up',
          vi: 'Chuẩn bị',
        },
        text: {
          en: 'Shoulders under the pads, balls of the feet on the edge of the step.',
          vi: 'Vai đặt dưới đệm, phần mũi bàn chân đặt trên mép bậc.',
        },
      },
      {
        title: {
          en: 'Stretch',
          vi: 'Kéo giãn',
        },
        text: {
          en: 'Lower the heels as far as comfortable.',
          vi: 'Hạ gót chân xuống thấp nhất mà vẫn thoải mái.',
        },
      },
      {
        title: {
          en: 'Raise',
          vi: 'Nhón lên',
        },
        text: {
          en: 'Rise up onto your toes as high as possible and pause.',
          vi: 'Nhón lên bằng mũi chân cao nhất có thể và dừng lại.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Bouncing at the bottom',
        vi: 'Nảy ở điểm thấp nhất',
      },
      {
        en: 'Bending the knees',
        vi: 'Gập gối',
      },
      {
        en: 'Short range of motion',
        vi: 'Biên độ chuyển động ngắn',
      },
    ],
    safety: {
      en: 'Control the stretch to protect the Achilles tendon.',
      vi: 'Kiểm soát pha kéo giãn để bảo vệ gân Achilles.',
    },
    recommendation: {
      recommended: '4 × 10–15',
      rest: '60 s',
      restSec: 60,
      reps: '12–15',
    },
  },
  Standing_Military_Press: {
    name: 'Overhead Press',
    equipmentLabel: {
      en: 'Barbell',
      vi: 'Thanh đòn',
    },
    description: {
      en: 'A standing barbell press that builds strong shoulders and triceps and demands a braced, stable core.',
      vi: 'Bài đẩy thanh đòn qua đầu ở tư thế đứng, giúp vai và tay sau khoẻ hơn, đồng thời đòi hỏi core được siết chặt và ổn định.',
    },
    steps: [
      {
        title: {
          en: 'Set up',
          vi: 'Chuẩn bị',
        },
        text: {
          en: 'Bar on the front rack at collarbone height, grip just outside shoulders, feet hip-width.',
          vi: 'Đặt thanh đòn ở tư thế front rack ngang xương đòn, tay nắm rộng hơn vai một chút, hai chân rộng bằng hông.',
        },
      },
      {
        title: {
          en: 'Brace',
          vi: 'Siết core',
        },
        text: {
          en: 'Squeeze glutes and abs so the ribs stay down — no leaning back.',
          vi: 'Siết mông và cơ bụng để xương sườn không bung ra — không ngả người ra sau.',
        },
      },
      {
        title: {
          en: 'Press',
          vi: 'Đẩy lên',
        },
        text: {
          en: 'Press the bar straight up, moving your head back slightly so the bar path stays vertical.',
          vi: 'Đẩy thanh đòn thẳng lên, hơi lùi đầu ra sau để quỹ đạo thanh đòn luôn thẳng đứng.',
        },
      },
      {
        title: {
          en: 'Lock out',
          vi: 'Khoá khớp',
        },
        text: {
          en: 'Finish with the bar over mid-foot and your head “through the window”, then lower to the collarbones.',
          vi: 'Kết thúc với thanh đòn ở phía trên giữa bàn chân và đầu “chui qua khung cửa sổ”, rồi hạ về ngang xương đòn.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Leaning back and turning it into an incline press',
        vi: 'Ngả người ra sau, biến bài tập thành đẩy ngực dốc',
      },
      {
        en: 'Bar drifting forward away from the face',
        vi: 'Thanh đòn trôi ra xa khỏi mặt',
      },
      {
        en: 'Flaring the ribs and over-arching',
        vi: 'Bung xương sườn và ưỡn lưng quá mức',
      },
    ],
    safety: {
      en: 'Start light to groove the bar path; use a rack at shoulder height so you never press from the floor.',
      vi: 'Bắt đầu với mức tạ nhẹ để làm quen quỹ đạo thanh đòn; dùng giá đỡ ngang vai để không bao giờ phải đẩy tạ từ sàn.',
    },
    breathing: {
      en: 'Big breath and brace at the bottom; exhale at or after lockout.',
      vi: 'Hít sâu và siết cơ bụng ở vị trí thấp nhất; thở ra khi hoặc sau khi khoá khớp.',
    },
    recommendation: {
      recommended: '4 × 5–8',
      rest: '2–3 min',
      restSec: 150,
      reps: '6–8',
    },
  },
  'Triceps_Pushdown_-_Rope_Attachment': {
    name: 'Rope Pushdown',
    equipmentLabel: {
      en: 'Cable, rope',
      vi: 'Cáp, dây thừng',
    },
    description: {
      en: 'A cable isolation exercise for the triceps; spreading the rope at the bottom maximises the contraction.',
      vi: 'Bài đơn khớp với cáp cho tay sau; tách dây thừng ra ở điểm dưới cùng giúp co cơ tối đa.',
    },
    steps: [
      {
        title: {
          en: 'Set up',
          vi: 'Chuẩn bị',
        },
        text: {
          en: 'Attach a rope to a high pulley, grab both ends, elbows at your sides.',
          vi: 'Gắn dây thừng vào ròng rọc cao, nắm hai đầu dây, khuỷu tay sát hai bên người.',
        },
      },
      {
        title: {
          en: 'Push down',
          vi: 'Đẩy xuống',
        },
        text: {
          en: 'Extend the elbows, pulling the rope apart at the bottom.',
          vi: 'Duỗi khuỷu tay, tách dây thừng sang hai bên ở điểm dưới cùng.',
        },
      },
      {
        title: {
          en: 'Return',
          vi: 'Trở về',
        },
        text: {
          en: 'Let the forearms rise to just above 90° without moving the elbows.',
          vi: 'Để cẳng tay đi lên đến hơi quá 90° mà không di chuyển khuỷu tay.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Elbows drifting forward',
        vi: 'Khuỷu tay trôi về trước',
      },
      {
        en: 'Leaning over the weight',
        vi: 'Chồm người lên trên tạ',
      },
      {
        en: 'Using the shoulders to push',
        vi: 'Dùng vai để đẩy',
      },
    ],
    safety: {
      en: 'Stand close enough that the cable runs vertically.',
      vi: 'Đứng đủ gần để dây cáp chạy thẳng đứng.',
    },
    recommendation: {
      recommended: '3 × 10–15',
      rest: '60 s',
      restSec: 60,
      reps: '10–12',
    },
  },
  'Wide-Grip_Lat_Pulldown': {
    name: 'Lat Pulldown',
    equipmentLabel: {
      en: 'Cable machine',
      vi: 'Máy cáp',
    },
    description: {
      en: 'A machine vertical pull that builds the lats and is easy to scale — a great pull-up progression.',
      vi: 'Bài kéo dọc trên máy giúp phát triển cơ xô và dễ điều chỉnh mức tạ — bước đệm tuyệt vời để tiến tới pull-up.',
    },
    steps: [
      {
        title: {
          en: 'Set up',
          vi: 'Chuẩn bị',
        },
        text: {
          en: 'Lock thighs under the pad, grip the bar wider than shoulders.',
          vi: 'Cố định đùi dưới đệm, nắm thanh rộng hơn vai.',
        },
      },
      {
        title: {
          en: 'Pull',
          vi: 'Kéo xuống',
        },
        text: {
          en: 'Pull the bar to the upper chest, elbows driving down and back.',
          vi: 'Kéo thanh về phía ngực trên, khuỷu tay hướng xuống và ra sau.',
        },
      },
      {
        title: {
          en: 'Return',
          vi: 'Trở về',
        },
        text: {
          en: 'Let the bar rise slowly until the arms are straight.',
          vi: 'Để thanh đi lên chậm rãi đến khi thẳng tay.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Leaning far back to use body weight',
        vi: 'Ngả người quá xa ra sau để lấy đà bằng trọng lượng cơ thể',
      },
      {
        en: 'Pulling the bar behind the neck',
        vi: 'Kéo thanh ra sau gáy',
      },
      {
        en: 'Partial range of motion',
        vi: 'Biên độ chuyển động không đầy đủ',
      },
    ],
    safety: {
      en: 'Keep the bar in front of your face throughout.',
      vi: 'Luôn giữ thanh ở phía trước mặt.',
    },
    recommendation: {
      recommended: '3 × 8–12',
      rest: '90 s',
      restSec: 90,
      reps: '10–12',
    },
  },
  Worlds_Greatest_Stretch: {
    name: 'World’s Greatest Stretch',
    recommendation: {
      recommended: '2 × 5 / side',
      reps: '5 / side',
    },
  },
};
