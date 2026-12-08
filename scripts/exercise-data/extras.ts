// SINH TỰ ĐỘNG từ bundle web FitTrack (10 hoạt động cardio `al`, 3 bài mobility riêng `Nh`/`w6`).
// Nội dung thuộc chủ dự án. Sửa nội dung trực tiếp ở đây; không còn sinh lại từ bundle.
// Chỉ lấy phần "bài tập"; chương trình cardio và MET thuộc Mốc 8.
// Giữ đúng bản web, kể cả "HIIT" và "Jump Rope" mang dụng cụ "Machine".
import type { Exercise } from '../../src/lib/exercise-catalog/schema.ts';

export const EXTRA_EXERCISES: Exercise[] = [
  {
    id: 'cardio:cyc',
    name: 'Cycling',
    nameVi: 'Đạp xe',
    kind: 'cardio',
    category: 'cardio',
    groups: ['Full Body'],
    subGroups: [],
    primaryMuscles: ['cardiovascular system'],
    secondaryMuscles: [],
    equipment: 'None',
    level: 'Beginner',
    mechanic: null,
    force: null,
    description: {
      en: 'Road or trail cycling. Low impact on the joints with a big aerobic and leg-endurance payoff.',
      vi: 'Đạp xe đường trường hoặc đường mòn. Ít tác động lên khớp mà cải thiện rõ rệt sức bền hiếu khí và sức bền đôi chân.',
    },
    steps: [
      {
        title: {
          en: 'Warm up',
          vi: 'Khởi động',
        },
        text: {
          en: 'Start with 5 minutes at an easy effort to raise your heart rate gradually.',
          vi: 'Bắt đầu với 5 phút cường độ nhẹ để tăng nhịp tim từ từ.',
        },
      },
      {
        title: {
          en: 'Main set',
          vi: 'Phần chính',
        },
        text: {
          en: 'Steady effort, can still talk.',
          vi: 'Gắng sức đều, vẫn nói chuyện được.',
        },
      },
      {
        title: {
          en: 'Cool down',
          vi: 'Thả lỏng',
        },
        text: {
          en: 'Finish with 3–5 minutes easy, then stretch your legs.',
          vi: 'Kết thúc bằng 3–5 phút nhẹ nhàng, sau đó giãn cơ chân.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Starting too fast and fading early',
        vi: 'Bắt đầu quá nhanh rồi đuối sức sớm',
      },
      {
        en: 'Skipping the warm-up and cool-down',
        vi: 'Bỏ qua khởi động và thả lỏng',
      },
      {
        en: 'Poor posture as you tire',
        vi: 'Sai tư thế khi bắt đầu mệt',
      },
    ],
    safety: {
      en: 'Stay hydrated, build volume gradually and stop if you feel dizzy, faint or chest pain.',
      vi: 'Uống đủ nước, tăng khối lượng tập từ từ và dừng lại nếu thấy chóng mặt, choáng váng hoặc đau ngực.',
    },
    recommendation: {
      text: {
        en: '60 min',
        vi: '60 phút',
      },
      rest: {
        en: '—',
        vi: '—',
      },
      reps: {
        en: '60 min',
        vi: '60 phút',
      },
      restSec: 60,
    },
  },
  {
    id: 'cardio:ell',
    name: 'Elliptical',
    nameVi: 'Máy elip',
    kind: 'cardio',
    category: 'cardio',
    groups: ['Full Body'],
    subGroups: [],
    primaryMuscles: ['cardiovascular system'],
    secondaryMuscles: [],
    equipment: 'Machine',
    level: 'Beginner',
    mechanic: null,
    force: null,
    description: {
      en: 'A smooth, no-impact full-body cardio machine. Push and pull the handles to involve the upper body.',
      vi: 'Máy cardio toàn thân êm ái, không gây tác động lên khớp. Đẩy và kéo tay cầm để huy động cả thân trên.',
    },
    steps: [
      {
        title: {
          en: 'Warm up',
          vi: 'Khởi động',
        },
        text: {
          en: 'Start with 5 minutes at an easy effort to raise your heart rate gradually.',
          vi: 'Bắt đầu với 5 phút cường độ nhẹ để tăng nhịp tim từ từ.',
        },
      },
      {
        title: {
          en: 'Main set',
          vi: 'Phần chính',
        },
        text: {
          en: 'Level 6–8, constant cadence.',
          vi: 'Cấp 6–8, giữ nhịp đều.',
        },
      },
      {
        title: {
          en: 'Cool down',
          vi: 'Thả lỏng',
        },
        text: {
          en: 'Finish with 3–5 minutes easy, then stretch your legs.',
          vi: 'Kết thúc bằng 3–5 phút nhẹ nhàng, sau đó giãn cơ chân.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Starting too fast and fading early',
        vi: 'Bắt đầu quá nhanh rồi đuối sức sớm',
      },
      {
        en: 'Skipping the warm-up and cool-down',
        vi: 'Bỏ qua khởi động và thả lỏng',
      },
      {
        en: 'Poor posture as you tire',
        vi: 'Sai tư thế khi bắt đầu mệt',
      },
    ],
    safety: {
      en: 'Stay hydrated, build volume gradually and stop if you feel dizzy, faint or chest pain.',
      vi: 'Uống đủ nước, tăng khối lượng tập từ từ và dừng lại nếu thấy chóng mặt, choáng váng hoặc đau ngực.',
    },
    recommendation: {
      text: {
        en: '30 min',
        vi: '30 phút',
      },
      rest: {
        en: '—',
        vi: '—',
      },
      reps: {
        en: '30 min',
        vi: '30 phút',
      },
      restSec: 60,
    },
  },
  {
    id: 'cardio:hiit',
    name: 'HIIT',
    nameVi: 'HIIT',
    kind: 'cardio',
    category: 'cardio',
    groups: ['Full Body'],
    subGroups: [],
    primaryMuscles: ['cardiovascular system'],
    secondaryMuscles: [],
    equipment: 'Machine',
    level: 'Beginner',
    mechanic: null,
    force: null,
    description: {
      en: 'High-intensity interval training: short bursts of hard work (e.g. mountain climbers, jump squats) with brief rests.',
      vi: 'Tập cường độ cao ngắt quãng: những đợt gắng sức ngắn (ví dụ mountain climber, squat bật nhảy) xen kẽ quãng nghỉ ngắn.',
    },
    steps: [
      {
        title: {
          en: 'Warm up',
          vi: 'Khởi động',
        },
        text: {
          en: 'Start with 5 minutes at an easy effort to raise your heart rate gradually.',
          vi: 'Bắt đầu với 5 phút cường độ nhẹ để tăng nhịp tim từ từ.',
        },
      },
      {
        title: {
          en: 'Main set',
          vi: 'Phần chính',
        },
        text: {
          en: '30 s work / 30 s rest × 16.',
          vi: '30 giây tập / 30 giây nghỉ × 16.',
        },
      },
      {
        title: {
          en: 'Cool down',
          vi: 'Thả lỏng',
        },
        text: {
          en: 'Finish with 3–5 minutes easy, then stretch your legs.',
          vi: 'Kết thúc bằng 3–5 phút nhẹ nhàng, sau đó giãn cơ chân.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Starting too fast and fading early',
        vi: 'Bắt đầu quá nhanh rồi đuối sức sớm',
      },
      {
        en: 'Skipping the warm-up and cool-down',
        vi: 'Bỏ qua khởi động và thả lỏng',
      },
      {
        en: 'Poor posture as you tire',
        vi: 'Sai tư thế khi bắt đầu mệt',
      },
    ],
    safety: {
      en: 'Stay hydrated, build volume gradually and stop if you feel dizzy, faint or chest pain.',
      vi: 'Uống đủ nước, tăng khối lượng tập từ từ và dừng lại nếu thấy chóng mặt, choáng váng hoặc đau ngực.',
    },
    recommendation: {
      text: {
        en: '16 min',
        vi: '16 phút',
      },
      rest: {
        en: '—',
        vi: '—',
      },
      reps: {
        en: '16 min',
        vi: '16 phút',
      },
      restSec: 60,
    },
  },
  {
    id: 'cardio:rope',
    name: 'Jump Rope',
    nameVi: 'Nhảy dây',
    kind: 'cardio',
    category: 'cardio',
    groups: ['Full Body'],
    subGroups: [],
    primaryMuscles: ['cardiovascular system'],
    secondaryMuscles: [],
    equipment: 'Machine',
    level: 'Beginner',
    mechanic: null,
    force: null,
    description: {
      en: 'Skipping rope improves coordination, calf endurance and conditioning in very little time.',
      vi: 'Nhảy dây cải thiện khả năng phối hợp, sức bền bắp chân và thể lực chỉ trong thời gian rất ngắn.',
    },
    steps: [
      {
        title: {
          en: 'Warm up',
          vi: 'Khởi động',
        },
        text: {
          en: 'Start with 5 minutes at an easy effort to raise your heart rate gradually.',
          vi: 'Bắt đầu với 5 phút cường độ nhẹ để tăng nhịp tim từ từ.',
        },
      },
      {
        title: {
          en: 'Main set',
          vi: 'Phần chính',
        },
        text: {
          en: '10 × 1 min on, 30 s rest.',
          vi: '10 × 1 phút nhảy, nghỉ 30 giây.',
        },
      },
      {
        title: {
          en: 'Cool down',
          vi: 'Thả lỏng',
        },
        text: {
          en: 'Finish with 3–5 minutes easy, then stretch your legs.',
          vi: 'Kết thúc bằng 3–5 phút nhẹ nhàng, sau đó giãn cơ chân.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Starting too fast and fading early',
        vi: 'Bắt đầu quá nhanh rồi đuối sức sớm',
      },
      {
        en: 'Skipping the warm-up and cool-down',
        vi: 'Bỏ qua khởi động và thả lỏng',
      },
      {
        en: 'Poor posture as you tire',
        vi: 'Sai tư thế khi bắt đầu mệt',
      },
    ],
    safety: {
      en: 'Stay hydrated, build volume gradually and stop if you feel dizzy, faint or chest pain.',
      vi: 'Uống đủ nước, tăng khối lượng tập từ từ và dừng lại nếu thấy chóng mặt, choáng váng hoặc đau ngực.',
    },
    recommendation: {
      text: {
        en: '15 min',
        vi: '15 phút',
      },
      rest: {
        en: '—',
        vi: '—',
      },
      reps: {
        en: '15 min',
        vi: '15 phút',
      },
      restSec: 60,
    },
  },
  {
    id: 'cardio:row',
    name: 'Rowing',
    nameVi: 'Chèo thuyền',
    kind: 'cardio',
    category: 'cardio',
    groups: ['Full Body'],
    subGroups: [],
    primaryMuscles: ['cardiovascular system'],
    secondaryMuscles: [],
    equipment: 'Machine',
    level: 'Beginner',
    mechanic: null,
    force: null,
    description: {
      en: 'Indoor rowing works legs, back and arms together. Drive with the legs, then lean back and pull.',
      vi: 'Chèo thuyền trong nhà vận động đồng thời chân, lưng và tay. Đạp bằng chân trước, rồi ngả người ra sau và kéo.',
    },
    steps: [
      {
        title: {
          en: 'Warm up',
          vi: 'Khởi động',
        },
        text: {
          en: 'Start with 5 minutes at an easy effort to raise your heart rate gradually.',
          vi: 'Bắt đầu với 5 phút cường độ nhẹ để tăng nhịp tim từ từ.',
        },
      },
      {
        title: {
          en: 'Main set',
          vi: 'Phần chính',
        },
        text: {
          en: '20–24 strokes per minute.',
          vi: '20–24 nhịp chèo mỗi phút.',
        },
      },
      {
        title: {
          en: 'Cool down',
          vi: 'Thả lỏng',
        },
        text: {
          en: 'Finish with 3–5 minutes easy, then stretch your legs.',
          vi: 'Kết thúc bằng 3–5 phút nhẹ nhàng, sau đó giãn cơ chân.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Starting too fast and fading early',
        vi: 'Bắt đầu quá nhanh rồi đuối sức sớm',
      },
      {
        en: 'Skipping the warm-up and cool-down',
        vi: 'Bỏ qua khởi động và thả lỏng',
      },
      {
        en: 'Poor posture as you tire',
        vi: 'Sai tư thế khi bắt đầu mệt',
      },
    ],
    safety: {
      en: 'Stay hydrated, build volume gradually and stop if you feel dizzy, faint or chest pain.',
      vi: 'Uống đủ nước, tăng khối lượng tập từ từ và dừng lại nếu thấy chóng mặt, choáng váng hoặc đau ngực.',
    },
    recommendation: {
      text: {
        en: '20 min',
        vi: '20 phút',
      },
      rest: {
        en: '—',
        vi: '—',
      },
      reps: {
        en: '20 min',
        vi: '20 phút',
      },
      restSec: 60,
    },
  },
  {
    id: 'cardio:run',
    name: 'Running',
    nameVi: 'Chạy bộ',
    kind: 'cardio',
    category: 'cardio',
    groups: ['Full Body'],
    subGroups: [],
    primaryMuscles: ['cardiovascular system'],
    secondaryMuscles: [],
    equipment: 'None',
    level: 'Beginner',
    mechanic: null,
    force: null,
    description: {
      en: 'Outdoor running at an easy, steady or fast pace. Builds aerobic capacity, leg endurance and burns plenty of energy.',
      vi: 'Chạy bộ ngoài trời với nhịp nhẹ, đều hoặc nhanh. Tăng sức bền hiếu khí, sức bền đôi chân và đốt nhiều năng lượng.',
    },
    steps: [
      {
        title: {
          en: 'Warm up',
          vi: 'Khởi động',
        },
        text: {
          en: 'Start with 5 minutes at an easy effort to raise your heart rate gradually.',
          vi: 'Bắt đầu với 5 phút cường độ nhẹ để tăng nhịp tim từ từ.',
        },
      },
      {
        title: {
          en: 'Main set',
          vi: 'Phần chính',
        },
        text: {
          en: 'Conversational pace · HR zone 2.',
          vi: 'Nhịp vẫn nói chuyện được · nhịp tim vùng 2.',
        },
      },
      {
        title: {
          en: 'Cool down',
          vi: 'Thả lỏng',
        },
        text: {
          en: 'Finish with 3–5 minutes easy, then stretch your legs.',
          vi: 'Kết thúc bằng 3–5 phút nhẹ nhàng, sau đó giãn cơ chân.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Starting too fast and fading early',
        vi: 'Bắt đầu quá nhanh rồi đuối sức sớm',
      },
      {
        en: 'Skipping the warm-up and cool-down',
        vi: 'Bỏ qua khởi động và thả lỏng',
      },
      {
        en: 'Poor posture as you tire',
        vi: 'Sai tư thế khi bắt đầu mệt',
      },
    ],
    safety: {
      en: 'Stay hydrated, build volume gradually and stop if you feel dizzy, faint or chest pain.',
      vi: 'Uống đủ nước, tăng khối lượng tập từ từ và dừng lại nếu thấy chóng mặt, choáng váng hoặc đau ngực.',
    },
    recommendation: {
      text: {
        en: '30 min',
        vi: '30 phút',
      },
      rest: {
        en: '—',
        vi: '—',
      },
      reps: {
        en: '30 min',
        vi: '30 phút',
      },
      restSec: 60,
    },
  },
  {
    id: 'cardio:sbike',
    name: 'Stationary Bike',
    nameVi: 'Xe đạp tập',
    kind: 'cardio',
    category: 'cardio',
    groups: ['Full Body'],
    subGroups: [],
    primaryMuscles: ['cardiovascular system'],
    secondaryMuscles: [],
    equipment: 'Machine',
    level: 'Beginner',
    mechanic: null,
    force: null,
    description: {
      en: 'Indoor cycling with adjustable resistance. Easy to control intensity — a great finisher after lifting.',
      vi: 'Đạp xe trong nhà với kháng lực điều chỉnh được. Dễ kiểm soát cường độ — bài kết thúc tuyệt vời sau buổi tập tạ.',
    },
    steps: [
      {
        title: {
          en: 'Warm up',
          vi: 'Khởi động',
        },
        text: {
          en: 'Start with 5 minutes at an easy effort to raise your heart rate gradually.',
          vi: 'Bắt đầu với 5 phút cường độ nhẹ để tăng nhịp tim từ từ.',
        },
      },
      {
        title: {
          en: 'Main set',
          vi: 'Phần chính',
        },
        text: {
          en: '85–95 rpm · moderate resistance.',
          vi: '85–95 vòng/phút · kháng lực vừa.',
        },
      },
      {
        title: {
          en: 'Cool down',
          vi: 'Thả lỏng',
        },
        text: {
          en: 'Finish with 3–5 minutes easy, then stretch your legs.',
          vi: 'Kết thúc bằng 3–5 phút nhẹ nhàng, sau đó giãn cơ chân.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Starting too fast and fading early',
        vi: 'Bắt đầu quá nhanh rồi đuối sức sớm',
      },
      {
        en: 'Skipping the warm-up and cool-down',
        vi: 'Bỏ qua khởi động và thả lỏng',
      },
      {
        en: 'Poor posture as you tire',
        vi: 'Sai tư thế khi bắt đầu mệt',
      },
    ],
    safety: {
      en: 'Stay hydrated, build volume gradually and stop if you feel dizzy, faint or chest pain.',
      vi: 'Uống đủ nước, tăng khối lượng tập từ từ và dừng lại nếu thấy chóng mặt, choáng váng hoặc đau ngực.',
    },
    recommendation: {
      text: {
        en: '20 min',
        vi: '20 phút',
      },
      rest: {
        en: '—',
        vi: '—',
      },
      reps: {
        en: '20 min',
        vi: '20 phút',
      },
      restSec: 60,
    },
  },
  {
    id: 'cardio:stair',
    name: 'Stair Climber',
    nameVi: 'Máy leo cầu thang',
    kind: 'cardio',
    category: 'cardio',
    groups: ['Full Body'],
    subGroups: [],
    primaryMuscles: ['cardiovascular system'],
    secondaryMuscles: [],
    equipment: 'Machine',
    level: 'Beginner',
    mechanic: null,
    force: null,
    description: {
      en: 'Continuous stair climbing — tough on lungs and glutes while staying low impact.',
      vi: 'Leo cầu thang liên tục — thử thách phổi và cơ mông nhưng vẫn ít tác động lên khớp.',
    },
    steps: [
      {
        title: {
          en: 'Warm up',
          vi: 'Khởi động',
        },
        text: {
          en: 'Start with 5 minutes at an easy effort to raise your heart rate gradually.',
          vi: 'Bắt đầu với 5 phút cường độ nhẹ để tăng nhịp tim từ từ.',
        },
      },
      {
        title: {
          en: 'Main set',
          vi: 'Phần chính',
        },
        text: {
          en: 'Level 6, no leaning on rails.',
          vi: 'Cấp 6, không tì vào tay vịn.',
        },
      },
      {
        title: {
          en: 'Cool down',
          vi: 'Thả lỏng',
        },
        text: {
          en: 'Finish with 3–5 minutes easy, then stretch your legs.',
          vi: 'Kết thúc bằng 3–5 phút nhẹ nhàng, sau đó giãn cơ chân.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Starting too fast and fading early',
        vi: 'Bắt đầu quá nhanh rồi đuối sức sớm',
      },
      {
        en: 'Skipping the warm-up and cool-down',
        vi: 'Bỏ qua khởi động và thả lỏng',
      },
      {
        en: 'Poor posture as you tire',
        vi: 'Sai tư thế khi bắt đầu mệt',
      },
    ],
    safety: {
      en: 'Stay hydrated, build volume gradually and stop if you feel dizzy, faint or chest pain.',
      vi: 'Uống đủ nước, tăng khối lượng tập từ từ và dừng lại nếu thấy chóng mặt, choáng váng hoặc đau ngực.',
    },
    recommendation: {
      text: {
        en: '20 min',
        vi: '20 phút',
      },
      rest: {
        en: '—',
        vi: '—',
      },
      reps: {
        en: '20 min',
        vi: '20 phút',
      },
      restSec: 60,
    },
  },
  {
    id: 'cardio:tread',
    name: 'Treadmill',
    nameVi: 'Máy chạy bộ',
    kind: 'cardio',
    category: 'cardio',
    groups: ['Full Body'],
    subGroups: [],
    primaryMuscles: ['cardiovascular system'],
    secondaryMuscles: [],
    equipment: 'Machine',
    level: 'Beginner',
    mechanic: null,
    force: null,
    description: {
      en: 'Steady or interval running with controllable speed and incline. Great for aerobic base and fat loss.',
      vi: 'Chạy đều hoặc chạy interval với tốc độ và độ dốc tuỳ chỉnh. Rất tốt để xây nền tảng sức bền hiếu khí và giảm mỡ.',
    },
    steps: [
      {
        title: {
          en: 'Warm up',
          vi: 'Khởi động',
        },
        text: {
          en: 'Start with 5 minutes at an easy effort to raise your heart rate gradually.',
          vi: 'Bắt đầu với 5 phút cường độ nhẹ để tăng nhịp tim từ từ.',
        },
      },
      {
        title: {
          en: 'Main set',
          vi: 'Phần chính',
        },
        text: {
          en: '8.5 km/h · 1% incline · HR 130–145.',
          vi: '8.5 km/h · dốc 1% · nhịp tim 130–145.',
        },
      },
      {
        title: {
          en: 'Cool down',
          vi: 'Thả lỏng',
        },
        text: {
          en: 'Finish with 3–5 minutes easy, then stretch your legs.',
          vi: 'Kết thúc bằng 3–5 phút nhẹ nhàng, sau đó giãn cơ chân.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Starting too fast and fading early',
        vi: 'Bắt đầu quá nhanh rồi đuối sức sớm',
      },
      {
        en: 'Skipping the warm-up and cool-down',
        vi: 'Bỏ qua khởi động và thả lỏng',
      },
      {
        en: 'Poor posture as you tire',
        vi: 'Sai tư thế khi bắt đầu mệt',
      },
    ],
    safety: {
      en: 'Stay hydrated, build volume gradually and stop if you feel dizzy, faint or chest pain.',
      vi: 'Uống đủ nước, tăng khối lượng tập từ từ và dừng lại nếu thấy chóng mặt, choáng váng hoặc đau ngực.',
    },
    recommendation: {
      text: {
        en: '30 min',
        vi: '30 phút',
      },
      rest: {
        en: '—',
        vi: '—',
      },
      reps: {
        en: '30 min',
        vi: '30 phút',
      },
      restSec: 60,
    },
  },
  {
    id: 'cardio:walk',
    name: 'Walking',
    nameVi: 'Đi bộ',
    kind: 'cardio',
    category: 'cardio',
    groups: ['Full Body'],
    subGroups: [],
    primaryMuscles: ['cardiovascular system'],
    secondaryMuscles: [],
    equipment: 'None',
    level: 'Beginner',
    mechanic: null,
    force: null,
    description: {
      en: 'Brisk walking is low impact and easy to recover from — ideal for daily activity, rest days and active recovery.',
      vi: 'Đi bộ nhanh ít tác động lên khớp và dễ hồi phục — lý tưởng cho vận động hằng ngày, ngày nghỉ và hồi phục chủ động.',
    },
    steps: [
      {
        title: {
          en: 'Warm up',
          vi: 'Khởi động',
        },
        text: {
          en: 'Start with 5 minutes at an easy effort to raise your heart rate gradually.',
          vi: 'Bắt đầu với 5 phút cường độ nhẹ để tăng nhịp tim từ từ.',
        },
      },
      {
        title: {
          en: 'Main set',
          vi: 'Phần chính',
        },
        text: {
          en: '~5.5 km/h, arms swinging.',
          vi: '~5.5 km/h, vung tay theo nhịp.',
        },
      },
      {
        title: {
          en: 'Cool down',
          vi: 'Thả lỏng',
        },
        text: {
          en: 'Finish with 3–5 minutes easy, then stretch your legs.',
          vi: 'Kết thúc bằng 3–5 phút nhẹ nhàng, sau đó giãn cơ chân.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Starting too fast and fading early',
        vi: 'Bắt đầu quá nhanh rồi đuối sức sớm',
      },
      {
        en: 'Skipping the warm-up and cool-down',
        vi: 'Bỏ qua khởi động và thả lỏng',
      },
      {
        en: 'Poor posture as you tire',
        vi: 'Sai tư thế khi bắt đầu mệt',
      },
    ],
    safety: {
      en: 'Stay hydrated, build volume gradually and stop if you feel dizzy, faint or chest pain.',
      vi: 'Uống đủ nước, tăng khối lượng tập từ từ và dừng lại nếu thấy chóng mặt, choáng váng hoặc đau ngực.',
    },
    recommendation: {
      text: {
        en: '30 min',
        vi: '30 phút',
      },
      rest: {
        en: '—',
        vi: '—',
      },
      reps: {
        en: '30 min',
        vi: '30 phút',
      },
      restSec: 60,
    },
  },
  {
    id: 'ft-90-90-hip-switch',
    name: '90/90 Hip Switch',
    kind: 'mobility',
    category: 'stretching',
    groups: ['Glutes', 'Glutes'],
    subGroups: [],
    primaryMuscles: ['glutes', 'abductors'],
    secondaryMuscles: [],
    equipment: 'None',
    level: 'Beginner',
    mechanic: null,
    force: 'static',
    description: {
      en: 'A mobility drill for the glutes and abductors. Move slowly and breathe into each position.',
      vi: 'Bài tập linh hoạt khớp cho mông và hông ngoài. Thực hiện chậm rãi và hít thở sâu ở mỗi tư thế.',
    },
    steps: [
      {
        text: {
          en: 'Sit on the floor with both knees bent to 90°, one leg in front of you and one to the side.',
          vi: 'Ngồi trên sàn với hai gối gập 90°, một chân ở phía trước và một chân ở bên cạnh.',
        },
      },
      {
        text: {
          en: 'Keeping your chest tall, rotate both knees to the other side so the legs switch positions.',
          vi: 'Giữ ngực thẳng, xoay cả hai gối sang phía bên kia để hai chân đổi vị trí.',
        },
      },
      {
        text: {
          en: 'Move slowly through the hips, using your hands for support if needed.',
          vi: 'Di chuyển chậm rãi ở khớp hông, dùng tay chống đỡ nếu cần.',
        },
      },
      {
        text: {
          en: 'Perform 10 switches, pausing briefly in each position.',
          vi: 'Thực hiện 10 lần đổi, dừng một chút ở mỗi tư thế.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Rushing through the positions',
        vi: 'Chuyển tư thế quá vội',
      },
      {
        en: 'Forcing past mild tension into pain',
        vi: 'Cố giãn quá mức căng nhẹ đến mức đau',
      },
      {
        en: 'Holding your breath',
        vi: 'Nín thở',
      },
    ],
    safety: {
      en: 'Move within a comfortable range. Avoid if it reproduces joint pain.',
      vi: 'Chỉ vận động trong biên độ thoải mái. Tránh bài này nếu nó gây đau khớp.',
    },
    breathing: {
      en: 'Exhale as you move deeper into each position.',
      vi: 'Thở ra khi bạn đi sâu hơn vào từng tư thế.',
    },
    recommendation: {
      text: {
        en: '2 × 10 switches',
        vi: '2 × 10 lần đổi',
      },
      rest: {
        en: '30 s',
        vi: '30 giây',
      },
      reps: {
        en: '10',
        vi: '10',
      },
      restSec: 30,
    },
  },
  {
    id: 'ft-couch-stretch',
    name: 'Couch Stretch',
    kind: 'mobility',
    category: 'stretching',
    groups: ['Quadriceps'],
    subGroups: [],
    primaryMuscles: ['quadriceps'],
    secondaryMuscles: [],
    equipment: 'None',
    level: 'Beginner',
    mechanic: null,
    force: 'static',
    description: {
      en: 'A mobility drill for the quads. Move slowly and breathe into each position.',
      vi: 'Bài tập linh hoạt khớp cho đùi trước. Thực hiện chậm rãi và hít thở sâu ở mỗi tư thế.',
    },
    steps: [
      {
        text: {
          en: 'Kneel with your back to a wall or couch and slide one knee back so the shin rests against it.',
          vi: 'Quỳ quay lưng vào tường hoặc ghế sofa, trượt một gối ra sau để ống chân áp vào đó.',
        },
      },
      {
        text: {
          en: 'Step the other foot forward into a half-kneeling position.',
          vi: 'Bước chân còn lại lên trước thành tư thế quỳ một gối.',
        },
      },
      {
        text: {
          en: 'Squeeze the glute of the back leg and lift the torso upright until you feel a stretch in the front of the hip and thigh.',
          vi: 'Siết mông của chân sau và nâng thân người thẳng lên đến khi cảm thấy căng ở phía trước hông và đùi.',
        },
      },
      {
        text: {
          en: 'Hold for 60 seconds, breathing slowly, then switch sides.',
          vi: 'Giữ 60 giây, thở chậm, rồi đổi bên.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Rushing through the positions',
        vi: 'Chuyển tư thế quá vội',
      },
      {
        en: 'Forcing past mild tension into pain',
        vi: 'Cố giãn quá mức căng nhẹ đến mức đau',
      },
      {
        en: 'Holding your breath',
        vi: 'Nín thở',
      },
    ],
    safety: {
      en: 'Move within a comfortable range. Avoid if it reproduces joint pain.',
      vi: 'Chỉ vận động trong biên độ thoải mái. Tránh bài này nếu nó gây đau khớp.',
    },
    breathing: {
      en: 'Exhale as you move deeper into each position.',
      vi: 'Thở ra khi bạn đi sâu hơn vào từng tư thế.',
    },
    recommendation: {
      text: {
        en: '2 × 60 s / side',
        vi: '2 × 60 giây / bên',
      },
      rest: {
        en: '30 s',
        vi: '30 giây',
      },
      reps: {
        en: '60 s',
        vi: '60 giây',
      },
      restSec: 30,
    },
  },
  {
    id: 'ft-thoracic-rotation',
    name: 'Thoracic Rotation',
    kind: 'mobility',
    category: 'stretching',
    groups: ['Back'],
    subGroups: [],
    primaryMuscles: ['middle back'],
    secondaryMuscles: [],
    equipment: 'None',
    level: 'Beginner',
    mechanic: null,
    force: 'static',
    description: {
      en: 'A mobility drill for the middle back. Move slowly and breathe into each position.',
      vi: 'Bài tập linh hoạt khớp cho lưng giữa. Thực hiện chậm rãi và hít thở sâu ở mỗi tư thế.',
    },
    steps: [
      {
        text: {
          en: 'Lie on your side with knees bent to 90° and stacked, arms straight in front of you.',
          vi: 'Nằm nghiêng, hai gối gập 90° chồng lên nhau, hai tay duỗi thẳng phía trước.',
        },
      },
      {
        text: {
          en: 'Keeping the knees together, open the top arm across your body and rotate your upper back toward the floor.',
          vi: 'Giữ hai gối khép, mở tay phía trên vắt qua người và xoay lưng trên về phía sàn.',
        },
      },
      {
        text: {
          en: 'Follow the hand with your eyes; exhale as you rotate.',
          vi: 'Nhìn theo bàn tay; thở ra khi xoay.',
        },
      },
      {
        text: {
          en: 'Return slowly. Perform 8 reps on each side.',
          vi: 'Trở về chậm rãi. Thực hiện 8 rep mỗi bên.',
        },
      },
    ],
    mistakes: [
      {
        en: 'Rushing through the positions',
        vi: 'Chuyển tư thế quá vội',
      },
      {
        en: 'Forcing past mild tension into pain',
        vi: 'Cố giãn quá mức căng nhẹ đến mức đau',
      },
      {
        en: 'Holding your breath',
        vi: 'Nín thở',
      },
    ],
    safety: {
      en: 'Move within a comfortable range. Avoid if it reproduces joint pain.',
      vi: 'Chỉ vận động trong biên độ thoải mái. Tránh bài này nếu nó gây đau khớp.',
    },
    breathing: {
      en: 'Exhale as you move deeper into each position.',
      vi: 'Thở ra khi bạn đi sâu hơn vào từng tư thế.',
    },
    recommendation: {
      text: {
        en: '2 × 8 / side',
        vi: '2 × 8 / bên',
      },
      rest: {
        en: '30 s',
        vi: '30 giây',
      },
      reps: {
        en: '8 / side',
        vi: '8 / bên',
      },
      restSec: 30,
    },
  },
];
