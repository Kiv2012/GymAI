# Nhiệm vụ: Bản đồ cơ (Mốc 4)

> Đề xuất: [de-xuat.md](de-xuat.md). Mỗi nhiệm vụ làm trong khoảng 15–60 phút, có test và lệnh kiểm tra riêng.
> AI tick `[x]` khi đã làm xong và lệnh kiểm tra đã đạt. Chỉ chủ dự án mới đánh dấu cả thay đổi là "Xong".
> Điều kiện bắt đầu: nhánh tạo từ `main` mới nhất. Nên nâng 5 gói Expo SDK 58 trước, để `expo-doctor` xanh (xem "Phụ thuộc" trong đề xuất).

Bố cục file dự kiến:
- `src/features/exercises/`:
  - `logic/bodyMap.ts`: bảng vùng → bộ lọc, bảng cơ → vùng, dựng dữ liệu tô màu;
  - `components/BodyMap.tsx`: bọc thư viện; lấy màu từ theme, khoá vùng không dùng, có nhãn đọc được;
  - `components/ViewModeSwitch.tsx`: công tắc "Danh sách / Bản đồ" (dùng `Chip`);
  - `components/detail/MuscleMap.tsx`: mục "Vùng cơ" ở trang chi tiết;
  - `screens/ExercisesScreen.tsx`, `screens/ExerciseDetailScreen.tsx`: nối vào màn hình;
  - `strings.ts`: chuỗi mới.
- Mock thư viện cho test giao diện: `__mocks__/react-native-body-highlighter.tsx` ở gốc repo. Mỗi vùng trong `data` và mỗi vùng chạm được là một `Pressable` có `testID` dạng `body-<side>-<slug>`, kèm thuộc tính cho biết mức tô.

## Giai đoạn 1: Chuẩn bị

- [x] **1. Cài thư viện và dựng thử trong Jest**
  - File: `package.json`, `pnpm-lock.yaml` (`npx expo install react-native-svg react-native-body-highlighter`), `jest.config.js` nếu cần, một test nháp
  - Test:
    - render `Body` thật (mặt trước và mặt sau) trong Jest không lỗi;
    - `pnpm why react-native-svg` chỉ ra một bản.

    Nếu Jest báo lỗi ESM thì thêm gói vào `transformIgnorePatterns`, như FlashList ở Mốc 3. Ghi vào Lệch kế hoạch.
  - Kiểm tra: `pnpm typecheck && pnpm lint && pnpm test`, và `pnpm dlx expo-doctor`. Mong đợi: đều đạt, không lệch phiên bản
  - Commit: `chore(ban-do-co): thêm react-native-body-highlighter và react-native-svg`

## Giai đoạn 2: Logic thuần (TDD)

- [x] **2. Bảng vùng → bộ lọc và bảng cơ → vùng**
  - File: `logic/bodyMap.ts`, `__tests__/bodyMap.test.ts`
  - Test (YC-19, YC-20):
    - từng dòng của bảng YC-19, kể cả `deltoids` cho kết quả khác nhau ở mặt trước và mặt sau;
    - nhóm con chỉ được đặt khi có bài trong loại đang chọn: "Giãn cơ" + `chest` → Ngực, không có nhóm con; "Sức mạnh" + `deltoids` mặt sau → Vai, Vai sau;
    - vùng không có trong bảng (`head`, `hands`…) cho `null` và nằm trong danh sách khoá;
    - mọi `Muscle` trong `MUSCLES` (trừ `cardiovascular system`) đều có vùng (test duyệt toàn bộ khoá, chống sót khi thêm cơ mới);
    - mọi nhóm con mà bảng đặt ra đều có trong `SUB_GROUPS_BY_GROUP` của nhóm tương ứng.
  - Kiểm tra: `pnpm test bodyMap`. Mong đợi: passed
  - Commit: `feat(ban-do-co): bảng vùng cơ và nhóm cơ`

- [ ] **3. Dữ liệu tô màu**
  - File: `logic/bodyMap.ts`, test
  - Test (YC-19, YC-20):
    - bench press: `chest` mức 1 (đậm); `deltoids` và `triceps` mức 2 (nhạt);
    - cơ vừa chính vừa phụ thì tô đậm; không có vùng nào trùng lặp;
    - `cardio:run` cho mảng rỗng;
    - bộ lọc Lưng + Lưng dưới chỉ tô `lower-back`; chỉ Lưng (không nhóm con) thì tô `trapezius`, `upper-back`, `lower-back`; Vai + Vai sau ở mặt trước không tô gì, ở mặt sau tô `deltoids`.
  - Kiểm tra: `pnpm test bodyMap`. Mong đợi: passed
  - Commit: `feat(ban-do-co): dữ liệu tô vùng cơ`

## Giai đoạn 3: Màn thư viện

- [ ] **4. Component BodyMap và mock**
  - File: `components/BodyMap.tsx`, `__mocks__/react-native-body-highlighter.tsx`, `__tests__/BodyMap.test.tsx`
  - Test (YC-21): dùng mock:
    - nhãn đọc được "Bản đồ cơ, mặt trước" / "mặt sau";
    - chạm vùng gọi `onRegionPress` với vùng và mặt;
    - vùng bị khoá không gọi;
    - màu tô lấy từ theme (sáng và tối, dùng `mockColorScheme`).

    Một test với thư viện thật (`jest.requireActual`): render không lỗi ở cả hai mặt.
  - Kiểm tra: `pnpm test BodyMap`. Mong đợi: passed
  - Commit: `feat(ban-do-co): component bản đồ cơ`

- [ ] **5. Chế độ Danh sách / Bản đồ**
  - File: `components/ViewModeSwitch.tsx`, `screens/ExercisesScreen.tsx`, `strings.ts`, `__tests__/app/exercises.test.tsx`
  - Test (YC-18, YC-21):
    - mặc định "Danh sách" được chọn;
    - chạm "Bản đồ" thì thấy hình mặt trước, dòng gợi ý và dòng đếm, không thấy ô tìm và hàng chip;
    - "Sau" đổi mặt;
    - chạm "Danh sách" thì quay lại, giữ chữ tìm cũ;
    - các nút đủ 48dp.
  - Kiểm tra: `pnpm test __tests__/app`. Mong đợi: passed, kể cả `tabs.test.tsx`
  - Commit: `feat(ban-do-co): chế độ xem bản đồ trong thư viện`

- [ ] **6. Chạm vùng để lọc, tô vùng đang lọc**
  - File: `screens/ExercisesScreen.tsx`, `__tests__/app/exercises.test.tsx`
  - Test (YC-19):
    - kịch bản vai sau: số đếm khớp hàm lọc;
    - kịch bản giữ bộ lọc khác (Giãn cơ + ngực);
    - chọn Lưng + Lưng dưới rồi mở bản đồ mặt sau thì chỉ `lower-back` được tô;
    - "Xoá lọc" ở chế độ Bản đồ thì bỏ tô.
  - Kiểm tra: `pnpm test __tests__/app/exercises`. Mong đợi: passed
  - Commit: `feat(ban-do-co): chạm vùng cơ để lọc`

## Giai đoạn 4: Trang chi tiết

- [ ] **7. Mục "Vùng cơ"**
  - File: `components/detail/MuscleMap.tsx`, `screens/ExerciseDetailScreen.tsx`, `__tests__/app/exercise-detail.test.tsx`
  - Test (YC-20):
    - bench press có mục "Vùng cơ", tô đúng mức;
    - hình ẩn với trình đọc màn hình;
    - `cardio:run` không có mục này;
    - thứ tự: mục này nằm sau "Cơ phụ".
  - Kiểm tra: `pnpm test __tests__/app`. Mong đợi: passed
  - Commit: `feat(ban-do-co): vùng cơ trên trang chi tiết`

## Giai đoạn cuối: Hoàn thiện

- [ ] **8. Kiểm tra toàn bộ, đo trên máy thật**
  - Kiểm tra: `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test:coverage`, `npx expo export --platform android`, `pnpm dlx expo-doctor`. Mong đợi: tất cả ĐẠT, độ phủ ≥ 80%
  - Test (YC-22): `bundle.test.ts` xanh; grep `fetch|supabase|http` trong code mới không có kết quả
  - Đo:
    - kích thước bundle Android trước và sau;
    - xem bản web ở cỡ 360×640 (sáng và tối);
    - build APK preview cho chủ dự án thử chạm vùng trên máy thật.

    Ghi kết quả vào Lệch kế hoạch.
  - Tài liệu (đặc tả, kiến trúc, CHANGELOG, lộ trình) không cập nhật ở đây mà ở `/hoan-tat`, sau Cổng 2.

## Bảng đối chiếu

| Mã yêu cầu / kịch bản (`YC-xx`) | Nhiệm vụ | Test |
|---|---|---|
| `YC-18` chế độ Danh sách / Bản đồ, đổi mặt | 5 | `__tests__/app/exercises.test.tsx` |
| `YC-19` chạm vùng để lọc, tô vùng đang lọc | 2, 3, 6 | `src/features/exercises/__tests__/bodyMap.test.ts`, `__tests__/app/exercises.test.tsx` |
| `YC-20` vùng cơ ở trang chi tiết | 2, 3, 7 | `src/features/exercises/__tests__/bodyMap.test.ts`, `__tests__/app/exercise-detail.test.tsx` |
| `YC-21` theme, 48dp, nhãn đọc được | 4, 5 | `src/features/exercises/__tests__/BodyMap.test.tsx`, `__tests__/app/exercises.test.tsx` |
| `YC-22` offline, không nạp zod | 1, 8 | `src/features/exercises/__tests__/bundle.test.ts`; grep ở nhiệm vụ 8 |
| SỬA câu phạm vi trong "Mục đích" | `/hoan-tat` | Đọc lại đặc tả sau khi gộp |

## Lệch kế hoạch

<!-- Ghi trong lúc làm: nhiệm vụ sai, thiếu, phát sinh, và cách xử lý. Đổi phạm vi thì phải quay lại Cổng 1. -->
